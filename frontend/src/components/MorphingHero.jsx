import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";
import CategorySelector from "./CategorySelector";
import ModuleHeroVisual from "./ModuleHeroVisual";

export default function MorphingHero() {
  const { active } = useCategory();
  const { content } = useContent();
  const hero = content?.hero || {};

  return (
    <section data-testid="hero-section" className="relative overflow-hidden">
      <div className="absolute inset-0 radial-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-100 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-20 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="font-mono-tight text-[11px] tracking-widest text-ink-soft mb-6 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: active.accent }} />
            {hero.kicker || "ERP • CLOUD • AI WORKFLOWS"}
          </div>

          <h1 className="font-display font-black text-ink text-5xl sm:text-6xl lg:text-7xl tracking-tighter leading-[0.95]">
            {hero.title_line_1 || "One Platform."}
            <br />
            <AnimatePresence mode="wait">
              <motion.span
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45 }}
                className="inline-block font-serif-display italic"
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
              className="mt-6 max-w-xl text-ink-soft text-base sm:text-lg"
            >
              <span className="font-display font-bold text-ink">
                {hero.tagline || "Your Growth, Powered by ERPion."}
              </span>{" "}
              {hero.subtitle ||
                "Automate operations, cut costs, and scale faster with ERP, AI agents, and custom business apps — all in one place."}
            </motion.p>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap gap-2">
            {(hero.badges || []).map((b) => (
              <span key={b} className="chip font-mono-tight text-[10px] tracking-widest text-ink-soft px-2.5 py-1.5">
                ✓ {b}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-3">
              SELECT YOUR ERP MODULE — UI MORPHS LIVE
            </div>
            <CategorySelector />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/demo"
              data-testid="hero-cta-demo"
              className="font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3 transition-transform hover:-translate-y-[1px]"
              style={{ backgroundColor: active.accent, color: "#fbf6ec" }}
            >
              {hero.cta_primary || "Get Started Today"} →
            </Link>
            <Link
              to="/contact"
              data-testid="hero-cta-modules"
              className="font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3 border border-ink/20 text-ink hover:bg-ink/5 transition-colors"
            >
              {hero.cta_secondary || "Schedule Demo"}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <ModuleHeroVisual />

          <div className="mt-6 grid grid-cols-3 gap-2">
            {(active.metrics || []).map((m) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="paper-card p-3"
              >
                <div className="font-mono-tight text-[9px] tracking-widest text-ink-soft">{m.label}</div>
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
