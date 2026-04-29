import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";
import CategorySelector from "./CategorySelector";
import CategoryVisual from "./CategoryVisual";

export default function MorphingHero() {
  const { active } = useCategory();
  const { content } = useContent();
  const hero = content?.hero || {};

  return (
    <section data-testid="hero-section" className="relative overflow-hidden">
      <div className="absolute inset-0 radial-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500 mb-6 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: active.accent }} />
            {hero.kicker || "// ERPNEXT • FRAPPE CLOUD • AI WORKFLOWS"}
          </div>

          <h1 className="font-display font-black text-zinc-50 text-5xl sm:text-6xl lg:text-7xl tracking-tighter leading-[0.95]">
            {hero.title_line_1 || "One Platform."}
            <br />
            <AnimatePresence mode="wait">
              <motion.span
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45 }}
                className="inline-block"
                style={{ color: active.accent }}
              >
                {hero.title_line_2 || "Every Process."}
              </motion.span>
            </AnimatePresence>
          </h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={`tag-${active.id}`}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 max-w-xl text-zinc-300 text-base sm:text-lg"
            >
              <span className="font-display font-bold text-zinc-100">
                {hero.tagline || "Your Growth, Powered by ERPion."}
              </span>{" "}
              {hero.subtitle ||
                "Automate operations, cut costs, and scale faster with ERPNext, AI agents, and custom business apps — all in one place."}
            </motion.p>
          </AnimatePresence>

          {/* Trust badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(hero.badges || []).map((b) => (
              <span
                key={b}
                className="font-mono-tight text-[10px] tracking-widest text-zinc-300 border border-white/10 px-2.5 py-1.5"
              >
                ✓ {b}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">
              // SELECT YOUR ERPNEXT MODULE — UI MORPHS LIVE
            </div>
            <CategorySelector />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/demo"
              data-testid="hero-cta-demo"
              className="font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3 transition-transform hover:-translate-y-[1px]"
              style={{ backgroundColor: active.accent, color: "#09090b" }}
            >
              {hero.cta_primary || "Get Started Today"} →
            </Link>
            <Link
              to="/contact"
              data-testid="hero-cta-modules"
              className="font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3 border border-white/15 text-zinc-200 hover:border-white/40 transition-colors"
            >
              {hero.cta_secondary || "Schedule Demo"}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`vis-${active.id}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
            >
              <CategoryVisual />
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {(active.metrics || []).map((m) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-white/10 bg-zinc-900/40 p-3"
              >
                <div className="font-mono-tight text-[9px] tracking-widest text-zinc-500">{m.label}</div>
                <div className="font-display font-bold text-2xl mt-1" style={{ color: active.accent }}>
                  {m.value}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
