import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";

export default function ModulesGrid() {
  const { categories, setActiveId } = useCategory();
  return (
    <section className="mx-auto max-w-7xl px-6 py-20" data-testid="modules-grid">
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-2">ERP MODULE MATRIX</div>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-ink">
            Eight ERP modules. <br className="hidden sm:block" />
            One Cloud spine and unlimited user licenses.
          </h2>
          <p className="text-ink-soft mt-3 max-w-2xl">
            Every module shares the same cloud data fabric — no integrations, no exports, no reconciliation midnight runs.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
          >
            <Link
              to={`/modules/${c.id}`}
              data-testid={`module-card-${c.id}`}
              onMouseEnter={() => setActiveId(c.id)}
              className="block paper-card p-5 transition-colors hover:bg-paper-soft"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tight text-[10px] tracking-widest text-ink-soft">{c.code}</span>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.accent }} />
              </div>
              <h3 className="font-display font-bold text-2xl mt-4 tracking-tight text-ink">{c.name}</h3>
              <p className="text-sm text-ink-soft mt-2 line-clamp-2">{c.tagline}</p>
              <div className="mt-5 flex items-center font-mono-tight text-[10px] tracking-widest" style={{ color: c.accent }}>
                ENTER MODULE →
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
