import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useMotionValue } from "framer-motion";
import { useCategory } from "../context/CategoryContext";

const STORAGE_KEY = "erpion_nexus_pos";

export default function FloatingNexus() {
  const { active } = useCategory();
  const loc = useLocation();
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0, top: 0, bottom: 0 });
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false);

  // Restore saved position
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved.x === "number" && typeof saved.y === "number") {
        x.set(saved.x);
        y.set(saved.y);
      }
    } catch (e) {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Compute drag bounds relative to the fixed anchor (bottom-right with 24px margin)
  useEffect(() => {
    const compute = () => {
      const el = containerRef.current;
      if (!el) return;
      const w = el.offsetWidth || 180;
      const h = el.offsetHeight || 50;
      const margin = 12;
      // anchor is bottom:24, right:24 → translate0 = (0,0)
      // movable left: -(viewportWidth - element width - margin*2) ... 0
      // movable up:   -(viewportHeight - element height - margin*2) ... 0
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setBounds({
        left: -(vw - w - margin - 24),
        right: 0,
        top: -(vh - h - margin - 24),
        bottom: 0,
      });
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  if (loc.pathname === "/nexus") return null;

  return (
    <motion.div
      ref={containerRef}
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      dragElastic={0.1}
      style={{ x, y, touchAction: "none" }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={
        dragging
          ? { opacity: 1, scale: 1.05 }
          : { opacity: 1, scale: 1, y: y.get() === 0 ? [0, -8, 0] : y.get() }
      }
      transition={{
        opacity: { duration: 0.4, delay: 0.6 },
        scale: { duration: 0.2 },
        y: dragging || y.get() !== 0 ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: "easeInOut" },
      }}
      onDragStart={() => {
        setDragging(true);
        moved.current = true;
      }}
      onDragEnd={() => {
        setDragging(false);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ x: x.get(), y: y.get() }));
        } catch (e) {
          // ignore quota
        }
        // small delay so the click handler can be suppressed
        setTimeout(() => {
          moved.current = false;
        }, 200);
      }}
      whileDrag={{ cursor: "grabbing" }}
      className="fixed bottom-6 right-6 z-50 select-none"
      data-testid="floating-nexus"
    >
      {/* Pulse ring (hidden while dragging) */}
      {!dragging && (
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-40 pointer-events-none"
          style={{ backgroundColor: active.accent }}
        />
      )}

      {/* Drag handle */}
      <button
        type="button"
        aria-label="Drag NEXUS button"
        data-testid="floating-nexus-drag"
        className="absolute -left-2 -top-2 h-6 w-6 grid place-items-center rounded-full bg-zinc-900 border border-white/15 text-zinc-400 hover:text-zinc-50 cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => e.stopPropagation()}
        title="Drag to reposition"
      >
        <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
          <circle cx="6" cy="6" r="1.5" />
          <circle cx="12" cy="6" r="1.5" />
          <circle cx="18" cy="6" r="1.5" />
          <circle cx="6" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="18" cy="12" r="1.5" />
          <circle cx="6" cy="18" r="1.5" />
          <circle cx="12" cy="18" r="1.5" />
          <circle cx="18" cy="18" r="1.5" />
        </svg>
      </button>

      <Link
        to="/nexus"
        data-testid="floating-nexus-btn"
        onClick={(e) => {
          // Suppress click if we just dragged
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="relative flex items-center gap-3 pl-4 pr-5 py-3 rounded-full font-mono-tight text-[11px] tracking-widest font-semibold cursor-grab active:cursor-grabbing"
        style={{
          backgroundColor: active.accent,
          color: "#09090b",
          boxShadow: `0 8px 28px ${active.accent}55`,
        }}
        draggable={false}
      >
        <span className="relative flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-950 animate-pulse" />
          <span className="font-display font-black text-base tracking-tight">NEXUS</span>
        </span>
        <span className="hidden sm:inline">ASK AI →</span>
      </Link>

      {/* Reset position button (visible only after movement) */}
      {(x.get() !== 0 || y.get() !== 0) && (
        <button
          type="button"
          data-testid="floating-nexus-reset"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            x.set(0);
            y.set(0);
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch (err) {
              // ignore
            }
          }}
          className="absolute -right-2 -top-2 h-6 w-6 grid place-items-center rounded-full bg-zinc-900 border border-white/15 text-zinc-400 hover:text-zinc-50 text-[11px]"
          title="Reset NEXUS position"
        >
          ✕
        </button>
      )}
    </motion.div>
  );
}
