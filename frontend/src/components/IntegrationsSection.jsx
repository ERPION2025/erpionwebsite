import { motion } from "framer-motion";
import { useContent } from "../hooks/useContent";

export default function IntegrationsSection() {
  const { content } = useContent();
  const data = content?.integrations;
  if (!data || !data.items?.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="integrations-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-2">INTEGRATIONS</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-ink">{data.title}</h2>
      <p className="text-ink-soft mt-3 max-w-2xl">{data.subtitle}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
        {data.items.map((it, i) => (
          <motion.div
            key={it.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            data-testid={`integration-${it.id}`}
            className="relative paper-card p-5 hover:bg-paper-soft transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tight text-[10px] tracking-widest" style={{ color: it.accent }}>
                ● {it.category?.toUpperCase()}
              </span>
            </div>
            <h3 className="font-display font-bold text-xl mt-3 tracking-tight text-ink">{it.name}</h3>
            <p className="text-sm text-ink-soft mt-2">{it.summary}</p>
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
