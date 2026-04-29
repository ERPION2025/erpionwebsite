import { useEffect, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";
import CategoryVisual from "../components/CategoryVisual";

export default function ModulePage() {
  const { id } = useParams();
  const { setActiveId, categories } = useCategory();
  const { content, loading } = useContent();
  const navigate = useNavigate();

  // Find module from CMS modules list (independent of context.active timing)
  const modules = (content && content.modules) || [];
  const mod = useMemo(
    () => modules.find((c) => c.id === id),
    [modules, id]
  );

  useEffect(() => {
    if (loading) return;
    if (!modules || modules.length === 0) return;
    if (!modules.find((c) => c.id === id)) {
      navigate("/modules", { replace: true });
      return;
    }
    setActiveId(id);
  }, [id, navigate, setActiveId, modules, loading]);

  // Loading state until CMS resolves
  if (!mod) {
    return (
      <main data-testid={`module-page-${id}`} className="mx-auto max-w-7xl px-6 pt-16 pb-20">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">LOADING MODULE…</div>
      </main>
    );
  }

  const accent = mod.accent || "#f59e0b";
  const metrics = mod.metrics || [];
  const features = mod.features || [];

  return (
    <main data-testid={`module-page-${mod.id}`} className="relative">
      <div className="absolute inset-0 radial-glow pointer-events-none" />

      <section className="mx-auto max-w-7xl px-6 pt-16 pb-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500 mb-4">
            MODULE • <span style={{ color: accent }}>{mod.code}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="font-display font-black text-5xl sm:text-6xl tracking-tighter"
          >
            {mod.name}
          </motion.h1>
          <p className="font-display text-2xl text-zinc-200 mt-4 tracking-tight">{mod.tagline}</p>
          <p className="text-zinc-400 mt-4 max-w-2xl">{mod.description}</p>

          {metrics.length > 0 && (
            <div className="mt-8 grid grid-cols-3 gap-2">
              {metrics.map((m) => (
                <div key={m.label} className="border border-white/10 bg-zinc-900/40 p-3">
                  <div className="font-mono-tight text-[9px] tracking-widest text-zinc-500">{m.label}</div>
                  <div className="font-display font-bold text-2xl mt-1" style={{ color: accent }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {features.length > 0 && (
            <div className="mt-10">
              <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">CAPABILITIES</div>
              <div className="grid sm:grid-cols-2 gap-2">
                {features.map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="border border-white/10 bg-zinc-900/30 px-4 py-3 flex items-center gap-3"
                  >
                    <span className="h-1.5 w-1.5" style={{ backgroundColor: accent }} />
                    <span className="text-sm text-zinc-200">{f}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex gap-3">
            <Link
              to="/demo" data-testid="module-demo-cta"
              className="font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3"
              style={{ backgroundColor: accent, color: "#09090b" }}
            >Schedule Demo →</Link>
            <Link
              to="/modules" data-testid="back-to-modules"
              className="font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3 border border-white/15 text-zinc-200"
            >← All Modules</Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <CategoryVisual />
        </div>
      </section>
    </main>
  );
}
