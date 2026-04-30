import { motion } from "framer-motion";
import { useContent } from "../hooks/useContent";

export default function ServicesSection() {
  const { content } = useContent();
  const list = content?.services || [];
  if (!list.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="services-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-2">SERVICE PILLARS</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-ink">
        Our <span className="font-serif-display italic">ERPion</span> Services.
      </h2>
      <p className="text-ink-soft mt-3 max-w-2xl">
        Comprehensive ERP + AI solutions to transform your business operations and drive sustainable growth.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {list.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            data-testid={`service-${s.id}`}
            className="relative paper-card p-6 group hover:bg-paper-soft transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tight text-[10px] tracking-widest text-ink-soft">{s.code}</span>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.accent }} />
            </div>
            <h3 className="font-display font-bold text-2xl mt-3 tracking-tight text-ink">{s.title}</h3>
            <p className="text-sm text-ink-soft mt-2">{s.summary}</p>
            <ul className="mt-5 space-y-1.5">
              {(s.bullets || []).map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-2 h-1 w-1 shrink-0" style={{ backgroundColor: s.accent }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div
              className="absolute left-0 top-0 bottom-0 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: s.accent }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
