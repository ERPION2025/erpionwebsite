import { motion } from "framer-motion";
import { useContent } from "../hooks/useContent";

export default function IndustriesSection() {
  const { content } = useContent();
  const list = content?.industries || [];
  if (!list.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="industries-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-2">INDUSTRIES</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-ink">
        Built for the industries that move the world.
      </h2>
      <p className="text-ink-soft mt-3 max-w-2xl">
        Industry-specific ERP + AI deployments. Pick yours.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mt-10">
        {list.map((ind, i) => (
          <motion.article
            key={ind.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            data-testid={`industry-${ind.id}`}
            className="paper-card p-7 hover:bg-paper-soft transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono-tight text-[10px] tracking-widest" style={{ color: ind.accent }}>
                ● INDUSTRY / {ind.id.toUpperCase()}
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl tracking-tight text-ink">{ind.title}</h3>
            <p className="text-sm text-ink-soft mt-3">{ind.summary}</p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(ind.outcomes || []).map((o) => (
                <div key={o} className="border border-ink/10 px-3 py-2 bg-paper">
                  <div className="font-mono-tight text-[10px] tracking-wide text-ink">{o}</div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
