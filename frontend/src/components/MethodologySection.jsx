import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";

export default function MethodologySection() {
  const { active } = useCategory();
  const { content } = useContent();
  const steps = content?.methodology || [];
  if (!steps.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="methodology-section">
      <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-2">IMPLEMENTATION PATH</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-ink">
        Steps for Successful Implementation.
      </h2>
      <p className="text-ink-soft mt-3 max-w-2xl">
        Our proven methodology ensures smooth ERP rollout tailored to your business.
      </p>

      <div className="mt-12 relative">
        <div className="absolute left-0 right-0 top-7 h-px bg-ink/10 hidden md:block" />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-2 relative">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              data-testid={`method-step-${s.step}`}
              className="relative"
            >
              <div className="flex md:flex-col items-start md:items-center gap-3 md:gap-0">
                <div
                  className="relative grid place-items-center h-14 w-14 md:mx-auto font-display font-black text-xl tracking-tight rounded-full"
                  style={{ backgroundColor: active.accent, color: "#fbf6ec" }}
                >
                  {s.step}
                </div>
                <div className="md:text-center md:mt-4">
                  <h3 className="font-display font-bold text-lg tracking-tight text-ink">{s.title}</h3>
                  <p className="text-sm text-ink-soft mt-1.5 max-w-[220px] md:mx-auto">{s.summary}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
