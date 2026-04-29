import { motion } from "framer-motion";
import { useContent } from "../hooks/useContent";

export default function IntegrationsSection() {
  const { content } = useContent();
  const data = content?.integrations;
  if (!data || !data.items?.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="integrations-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">INTEGRATIONS</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter">{data.title}</h2>
      <p className="text-zinc-400 mt-3 max-w-2xl">{data.subtitle}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
        {data.items.map((it, i) => (
          <motion.div
            key={it.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            data-testid={`integration-${it.id}`}
            className="relative border border-white/10 bg-zinc-900/30 p-5 hover:bg-zinc-900/60 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span
                className="font-mono-tight text-[10px] tracking-widest"
                style={{ color: it.accent }}
              >
                ● {it.category?.toUpperCase()}
              </span>
            </div>
            <h3 className="font-display font-bold text-xl mt-3 tracking-tight text-zinc-50">{it.name}</h3>
            <p className="text-sm text-zinc-400 mt-2">{it.summary}</p>
            <div
              className="absolute left-0 top-0 bottom-0 w-[2px]"
              style={{ backgroundColor: it.accent, opacity: 0.6 }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
