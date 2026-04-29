import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";

// Per-category vector animation. Each variant uses the active accent color.
export default function CategoryVisual() {
  const { active } = useCategory();
  const c = active.accent;

  switch (active.visual) {
    case "gears":
      return <GearsVisual color={c} />;
    case "network":
      return <NetworkVisual color={c} />;
    case "pipeline":
      return <PipelineVisual color={c} />;
    case "ledger":
      return <LedgerVisual color={c} />;
    case "people":
      return <PeopleVisual color={c} />;
    case "routes":
      return <RoutesVisual color={c} />;
    case "console":
      return <ConsoleVisual color={c} />;
    case "fabric":
      return <FabricVisual color={c} />;
    default:
      return null;
  }
}

const Frame = ({ children, color }) => (
  <div className="relative aspect-square w-full max-w-[520px] border border-white/10 bg-zinc-900/40 backdrop-blur-sm overflow-hidden">
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: `radial-gradient(60% 60% at 50% 50%, ${color}22 0%, transparent 70%)` }}
    />
    <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-tight text-[10px] tracking-widest text-zinc-500">
      <span>// VISUAL.STREAM</span>
      <span style={{ color }}>● LIVE</span>
    </div>
    <div className="absolute inset-0 grid place-items-center p-10">{children}</div>
  </div>
);

const GearsVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {[
        { cx: 70, cy: 80, r: 38, dur: 8, dir: 1 },
        { cx: 140, cy: 130, r: 28, dur: 6, dir: -1 },
        { cx: 130, cy: 60, r: 18, dur: 4, dir: 1 },
      ].map((g, i) => (
        <motion.g
          key={i}
          style={{ originX: `${g.cx}px`, originY: `${g.cy}px` }}
          animate={{ rotate: 360 * g.dir }}
          transition={{ repeat: Infinity, duration: g.dur, ease: "linear" }}
        >
          <circle cx={g.cx} cy={g.cy} r={g.r} fill="none" stroke={color} strokeWidth="1.5" />
          <circle cx={g.cx} cy={g.cy} r={g.r * 0.55} fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
          {Array.from({ length: 12 }).map((_, j) => {
            const a = (j / 12) * Math.PI * 2;
            const x1 = g.cx + Math.cos(a) * g.r;
            const y1 = g.cy + Math.sin(a) * g.r;
            const x2 = g.cx + Math.cos(a) * (g.r + 6);
            const y2 = g.cy + Math.sin(a) * (g.r + 6);
            return <line key={j} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2" />;
          })}
        </motion.g>
      ))}
      <line x1="0" y1="170" x2="200" y2="170" stroke={color} strokeOpacity="0.3" strokeDasharray="2 6" />
    </svg>
  </Frame>
);

const NetworkVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {Array.from({ length: 18 }).map((_, i) => {
        const x = (i % 6) * 36 + 14;
        const y = Math.floor(i / 6) * 56 + 30;
        return (
          <g key={i}>
            <motion.circle
              cx={x}
              cy={y}
              r="3"
              fill={color}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.1 }}
            />
            {i % 6 < 5 && <line x1={x} y1={y} x2={x + 36} y2={y} stroke={color} strokeOpacity="0.25" />}
            {i < 12 && <line x1={x} y1={y} x2={x} y2={y + 56} stroke={color} strokeOpacity="0.25" />}
          </g>
        );
      })}
      <motion.circle
        cx="100" cy="100" r="6" fill={color}
        animate={{ scale: [1, 2.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  </Frame>
);

const PipelineVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {[40, 90, 140].map((y, i) => (
        <g key={i}>
          <line x1="10" y1={y} x2="190" y2={y} stroke={color} strokeOpacity="0.25" strokeWidth="2" />
          <motion.circle
            cx={10} cy={y} r="5" fill={color}
            animate={{ cx: [10, 190] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "linear", delay: i * 0.7 }}
          />
        </g>
      ))}
      <text x="10" y="180" fill={color} fontSize="9" fontFamily="monospace" letterSpacing="2">PO → GRN → INV → PAID</text>
    </svg>
  </Frame>
);

const LedgerVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {Array.from({ length: 24 }).map((_, i) => {
        const x = 16 + (i % 12) * 14;
        const h = 20 + (Math.sin(i * 1.7) + 1.2) * 30;
        const y = 160 - h;
        return (
          <motion.rect
            key={i} x={x} y={y} width="8" height={h} fill={color}
            initial={{ opacity: 0, y: y + 30 }} animate={{ opacity: 0.85, y }}
            transition={{ delay: i * 0.05, duration: 0.6 }}
          />
        );
      })}
      <line x1="10" y1="160" x2="190" y2="160" stroke={color} strokeOpacity="0.4" />
      <text x="14" y="178" fill={color} fontSize="9" fontFamily="monospace" letterSpacing="2">FY26 // CASHFLOW</text>
    </svg>
  </Frame>
);

const PeopleVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <circle cx="100" cy="100" r="14" fill={color} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const x = 100 + Math.cos(a) * 65;
        const y = 100 + Math.sin(a) * 65;
        return (
          <g key={i}>
            <line x1="100" y1="100" x2={x} y2={y} stroke={color} strokeOpacity="0.25" />
            <motion.circle
              cx={x} cy={y} r="7" fill={color} fillOpacity="0.7"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
            />
          </g>
        );
      })}
    </svg>
  </Frame>
);

const RoutesVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      <path
        d="M10 160 Q 50 60 100 100 T 190 40"
        fill="none" stroke={color} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="3 4"
      />
      <motion.circle
        cx="10" cy="160" r="5" fill={color}
        animate={{ offsetDistance: ["0%", "100%"] }}
        style={{ offsetPath: "path('M10 160 Q 50 60 100 100 T 190 40')" }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      {[
        [10, 160], [100, 100], [190, 40],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="none" stroke={color} />
          <circle cx={x} cy={y} r="2" fill={color} />
        </g>
      ))}
    </svg>
  </Frame>
);

const ConsoleVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {[40, 70, 100, 130, 160].map((y, i) => (
        <g key={i}>
          <text x="10" y={y} fill={color} fontSize="8" fontFamily="monospace" letterSpacing="1.5">
            {["SLA","INC","MTTR","CPU","NET"][i]}
          </text>
          <rect x="50" y={y - 8} width="120" height="10" fill={color} fillOpacity="0.1" />
          <motion.rect
            x="50" y={y - 8} height="10" fill={color}
            initial={{ width: 0 }} animate={{ width: 30 + (i * 22) % 100 }}
            transition={{ duration: 1.4, delay: i * 0.1 }}
          />
        </g>
      ))}
    </svg>
  </Frame>
);

const FabricVisual = ({ color }) => (
  <Frame color={color}>
    <svg viewBox="0 0 200 200" className="w-full h-full">
      {Array.from({ length: 14 }).map((_, i) =>
        Array.from({ length: 14 }).map((__, j) => (
          <motion.rect
            key={`${i}-${j}`} x={i * 14 + 4} y={j * 14 + 4} width="10" height="10" fill="none"
            stroke={color} strokeOpacity={(i + j) % 3 === 0 ? 0.6 : 0.18}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: (i + j) * 0.015 }}
          />
        ))
      )}
    </svg>
  </Frame>
);
