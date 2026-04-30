import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";

export default function Footer() {
  const { active } = useCategory();
  const { content } = useContent();
  const brand = content?.brand || { name: "ERPion Technologies", mark: "ER" };
  const contact = content?.contact || { address_lines: [], emails: [], phones: [], hours: [] };

  return (
    <footer data-testid="site-footer" className="border-t border-ink/10 mt-24 bg-paper-soft">
      <div className="mx-auto max-w-7xl px-6 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div
              className="h-7 w-7 grid place-items-center font-mono-tight text-[10px] font-semibold"
              style={{ backgroundColor: active.accent, color: "#fbf6ec" }}
            >
              {brand.mark || "ER"}
            </div>
            <div className="font-display font-bold text-ink text-lg tracking-tighter">{brand.name}</div>
          </div>
          <p className="mt-4 text-sm text-ink-soft max-w-xs">
            {brand.tagline_short || "ERP, AI & Custom Apps — One Platform."}
          </p>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-3">PRODUCT</div>
          <ul className="space-y-2 text-sm text-ink">
            <li><Link to="/services" className="hover:opacity-70">Services</Link></li>
            <li><Link to="/modules" className="hover:opacity-70">ERP Modules</Link></li>
            <li><Link to="/industries" className="hover:opacity-70">Industries</Link></li>
            <li><Link to="/demo" className="hover:opacity-70">Schedule Demo</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-3">CONTACT</div>
          <ul className="space-y-1 text-sm text-ink">
            {(contact.emails || []).map((e) => <li key={e}><a href={`mailto:${e}`} className="hover:opacity-70">{e}</a></li>)}
            {(contact.phones || []).map((p) => <li key={p}><a href={`tel:${p}`} className="hover:opacity-70">{p}</a></li>)}
            {(contact.address_lines || []).map((l, i) => <li key={i} className="text-ink-soft text-xs leading-relaxed">{l}</li>)}
          </ul>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mb-3">SYSTEM</div>
          <div className="flex items-center gap-2 text-sm text-ink">
            <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: active.accent }} />
            All services online
          </div>
          {(contact.hours || []).map((h, i) => (
            <div key={i} className="font-mono-tight text-[10px] text-ink-soft mt-2">{h}</div>
          ))}
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row gap-2 sm:justify-between sm:items-center font-mono-tight text-[10px] tracking-widest text-ink-soft uppercase">
          <span>© 2026 {brand.legal_name || brand.name} • ALL RIGHTS RESERVED</span>
          <span>BUILT ON ERP • POWERED BY AI</span>
        </div>
      </div>
    </footer>
  );
}
