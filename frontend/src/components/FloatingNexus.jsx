import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";

export default function FloatingNexus() {
  const { active } = useCategory();
  const loc = useLocation();
  if (loc.pathname === "/nexus") return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -8, 0],
      }}
      transition={{
        opacity: { duration: 0.4, delay: 0.6 },
        scale: { duration: 0.4, delay: 0.6 },
        y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      }}
      className="fixed bottom-6 right-6 z-50"
      data-testid="floating-nexus"
    >
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-40 pointer-events-none"
        style={{ backgroundColor: active.accent }}
      />
      <Link
        to="/nexus"
        data-testid="floating-nexus-btn"
        className="relative flex items-center gap-3 pl-4 pr-5 py-3 rounded-full font-mono-tight text-[11px] tracking-widest font-semibold transition-transform hover:-translate-y-0.5"
        style={{
          backgroundColor: active.accent,
          color: "#09090b",
          boxShadow: `0 8px 28px ${active.accent}55`,
        }}
      >
        <span className="relative flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-950 animate-pulse" />
          <span className="font-display font-black text-base tracking-tight">NEXUS</span>
        </span>
        <span className="hidden sm:inline">ASK AI →</span>
      </Link>
    </motion.div>
  );
}
