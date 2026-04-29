import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/modules", label: "ERPNext" },
  { to: "/industries", label: "Industries" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

export default function Navigation() {
  const { active } = useCategory();
  const { content } = useContent();
  const loc = useLocation();
  const brand = content?.brand || { name: "ERPion Technologies", mark: "ER" };

  return (
    <header
      data-testid="site-nav"
      className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-6 flex h-16 items-center justify-between">
        <Link to="/" data-testid="brand-logo" className="flex items-center gap-3 group">
          <div
            className="h-7 w-7 grid place-items-center font-mono-tight text-[10px] font-semibold transition-colors"
            style={{ backgroundColor: active.accent, color: "#09090b" }}
          >
            {brand.mark || "ER"}
          </div>
          <div className="leading-none">
            <div className="font-display font-bold text-zinc-50 text-lg tracking-tighter">{brand.name}</div>
            <div className="font-mono-tight text-[9px] text-zinc-500">// ERPNEXT • AI • CUSTOM APPS</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const activeRoute = loc.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                data-testid={`nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="relative px-3 py-2 font-mono-tight text-[11px] uppercase tracking-widest text-zinc-400 hover:text-zinc-50 transition-colors"
              >
                {l.label}
                {activeRoute && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-3 right-3 -bottom-[1px] h-[2px]"
                    style={{ backgroundColor: active.accent }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/demo"
          data-testid="nav-demo-cta"
          className="font-mono-tight text-[11px] uppercase tracking-widest px-4 py-2 border transition-all"
          style={{ borderColor: active.accent, color: active.accent }}
        >
          Schedule Demo →
        </Link>
      </div>
    </header>
  );
}
