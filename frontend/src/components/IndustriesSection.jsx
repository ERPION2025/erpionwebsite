import { motion } from "framer-motion";
import { useContent } from "../hooks/useContent";

export default function IndustriesSection() {
  const { content } = useContent();
  const list = content?.industries || [];
  if (!list.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="industries-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">// 005 / INDUSTRIES</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter">
        Built for the industries that move the world.
      </h2>
      <p className="text-zinc-400 mt-3 max-w-2xl">
        Industry-specific ERPNext + AI deployments. Pick yours.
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
            className="border border-white/10 bg-zinc-900/30 p-7 hover:bg-zinc-900/50 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono-tight text-[10px] tracking-widest" style={{ color: ind.accent }}>
                ● INDUSTRY / {ind.id.toUpperCase()}
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl tracking-tight text-zinc-50">{ind.title}</h3>
            <p className="text-sm text-zinc-400 mt-3">{ind.summary}</p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(ind.outcomes || []).map((o) => (
                <div key={o} className="border border-white/10 px-3 py-2">
                  <div className="font-mono-tight text-[10px] tracking-wide text-zinc-300">{o}</div>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
