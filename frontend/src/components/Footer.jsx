import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";
import { useContent } from "../hooks/useContent";

export default function Footer() {
  const { active } = useCategory();
  const { content } = useContent();
  const brand = content?.brand || { name: "ERPion Technologies", mark: "ER" };
  const contact = content?.contact || { address_lines: [], emails: [], phones: [], hours: [] };

  return (
    <footer data-testid="site-footer" className="border-t border-white/5 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div
              className="h-7 w-7 grid place-items-center font-mono-tight text-[10px] font-semibold"
              style={{ backgroundColor: active.accent, color: "#09090b" }}
            >
              {brand.mark || "ER"}
            </div>
            <div className="font-display font-bold text-zinc-50 text-lg tracking-tighter">{brand.name}</div>
          </div>
          <p className="mt-4 text-sm text-zinc-400 max-w-xs">
            {brand.tagline_short || "ERPNext, AI & Custom Apps — One Platform."}
          </p>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">// PRODUCT</div>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li><Link to="/services" className="hover:text-zinc-50">Services</Link></li>
            <li><Link to="/modules" className="hover:text-zinc-50">ERPNext Modules</Link></li>
            <li><Link to="/industries" className="hover:text-zinc-50">Industries</Link></li>
            <li><Link to="/pricing" className="hover:text-zinc-50">Pricing</Link></li>
            <li><Link to="/demo" className="hover:text-zinc-50">Schedule Demo</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">// CONTACT</div>
          <ul className="space-y-1 text-sm text-zinc-300">
            {(contact.emails || []).map((e) => <li key={e}><a href={`mailto:${e}`} className="hover:text-zinc-50">{e}</a></li>)}
            {(contact.phones || []).map((p) => <li key={p}><a href={`tel:${p}`} className="hover:text-zinc-50">{p}</a></li>)}
            {(contact.address_lines || []).map((l, i) => <li key={i} className="text-zinc-400">{l}</li>)}
          </ul>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">// SYSTEM</div>
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: active.accent }} />
            All services online
          </div>
          {(contact.hours || []).map((h, i) => (
            <div key={i} className="font-mono-tight text-[10px] text-zinc-500 mt-2">{h}</div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row gap-2 sm:justify-between sm:items-center font-mono-tight text-[10px] tracking-widest text-zinc-500 uppercase">
          <span>© 2026 {brand.legal_name || brand.name} // ALL RIGHTS RESERVED</span>
          <span>BUILT ON ERPNEXT • POWERED BY AI</span>
        </div>
      </div>
    </footer>
  );
}
