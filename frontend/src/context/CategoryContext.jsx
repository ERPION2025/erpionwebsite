import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CATEGORIES, getCategory } from "../data/categories";

const CategoryContext = createContext(null);

export const CategoryProvider = ({ children }) => {
  const [activeId, setActiveId] = useState("manufacturing");
  const active = useMemo(() => getCategory(activeId), [activeId]);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent-color", active.accent);
    document.documentElement.style.setProperty("--accent-glow", active.glow);
  }, [active]);

  const value = useMemo(
    () => ({ activeId, setActiveId, active, categories: CATEGORIES }),
    [activeId, active]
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
