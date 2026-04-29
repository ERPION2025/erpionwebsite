import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useContent } from "../hooks/useContent";

const CategoryContext = createContext(null);

const FALLBACK = [
  { id: "manufacturing", code: "MFG-01", name: "Manufacturing", accent: "#f59e0b",
    tagline: "Forge throughput.", description: "ERPNext Manufacturing.",
    metrics: [], features: [], visual: "gears" },
];

export const CategoryProvider = ({ children }) => {
  const { content } = useContent();
  const modules = (content && content.modules) || FALLBACK;
  const [activeId, setActiveId] = useState("manufacturing");

  const active = useMemo(
    () => modules.find((c) => c.id === activeId) || modules[0],
    [activeId, modules]
  );

  useEffect(() => {
    if (!active) return;
    document.documentElement.style.setProperty("--accent-color", active.accent);
    const a = active.accent;
    // build a soft-glow rgba from the hex
    const hex = (a || "#f59e0b").replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    document.documentElement.style.setProperty(
      "--accent-glow",
      `rgba(${r}, ${g}, ${b}, 0.22)`
    );
  }, [active]);

  const value = useMemo(
    () => ({ activeId, setActiveId, active, categories: modules }),
    [activeId, active, modules]
  );

  return (
    <CategoryContext.Provider value={value}>{children}</CategoryContext.Provider>
  );
};

export const useCategory = () => {
  const ctx = useContext(CategoryContext);
  if (!ctx) throw new Error("useCategory must be used within CategoryProvider");
  return ctx;
};
