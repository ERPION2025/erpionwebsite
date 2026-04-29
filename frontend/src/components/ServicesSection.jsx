import { motion } from "framer-motion";
import { useContent } from "../hooks/useContent";

export default function ServicesSection() {
  const { content } = useContent();
  const list = content?.services || [];
  if (!list.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="services-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">// 001 / SERVICE.PILLARS</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter">
        Our ERPion Services.
      </h2>
      <p className="text-zinc-400 mt-3 max-w-2xl">
        Comprehensive ERPNext + AI solutions to transform your business operations and drive sustainable growth.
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
            className="relative border border-white/10 bg-zinc-900/30 p-6 group hover:bg-zinc-900/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tight text-[10px] tracking-widest text-zinc-500">{s.code}</span>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.accent }} />
            </div>
            <h3 className="font-display font-bold text-2xl mt-3 tracking-tight text-zinc-50">{s.title}</h3>
            <p className="text-sm text-zinc-400 mt-2">{s.summary}</p>
            <ul className="mt-5 space-y-1.5">
              {(s.bullets || []).map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-zinc-300">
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
