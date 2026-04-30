import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";

export default function CategorySelector() {
  const { categories, activeId, setActiveId } = useCategory();
  return (
    <div data-testid="category-selector" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {categories.map((c) => {
        const isActive = activeId === c.id;
        return (
          <button
            key={c.id}
            data-testid={`category-btn-${c.id}`}
            onClick={() => setActiveId(c.id)}
            className="relative text-left p-3 paper-card hover:bg-paper-soft transition-colors"
            style={{
              borderColor: isActive ? c.accent : undefined,
              boxShadow: isActive ? `0 0 0 1px ${c.accent}` : undefined,
            }}
          >
            <div className="font-mono-tight text-[9px] tracking-widest text-ink-soft">{c.code}</div>
            <div
              className="font-display text-base font-bold mt-1 transition-colors text-ink"
              style={{ color: isActive ? c.accent : undefined }}
            >
              {c.name}
            </div>
            {isActive && (
              <motion.div
                layoutId="cat-active-bar"
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ backgroundColor: c.accent }}
              />
            )}
            <div
              className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full transition-opacity"
              style={{ backgroundColor: c.accent, opacity: isActive ? 1 : 0.35 }}
            />
          </button>
        );
      })}
    </div>
  );
}
