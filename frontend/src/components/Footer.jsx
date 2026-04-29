import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";

export default function Footer() {
  const { active } = useCategory();
  return (
    <footer data-testid="site-footer" className="border-t border-white/5 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div
              className="h-7 w-7 grid place-items-center font-mono-tight text-[10px] font-semibold"
              style={{ backgroundColor: active.accent, color: "#09090b" }}
            >
              NX
            </div>
            <div className="font-display font-bold text-zinc-50 text-lg tracking-tighter">NexusERP</div>
          </div>
          <p className="mt-4 text-sm text-zinc-400 max-w-xs">
            One operating system for every business unit — Manufacturing, SCM, P2P, Finance, HR, Logistics, Operations, AFS.
          </p>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">// PRODUCT</div>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li><Link to="/modules" className="hover:text-zinc-50">Modules</Link></li>
            <li><Link to="/pricing" className="hover:text-zinc-50">Pricing</Link></li>
            <li><Link to="/demo" className="hover:text-zinc-50">Request Demo</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">// COMPANY</div>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li><Link to="/case-studies" className="hover:text-zinc-50">Case Studies</Link></li>
            <li><Link to="/contact" className="hover:text-zinc-50">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-3">// SYSTEM</div>
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: active.accent }} />
            All services online
          </div>
          <div className="font-mono-tight text-[10px] text-zinc-500 mt-3">v.2026.02 — uptime 99.998%</div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-6 flex justify-between items-center font-mono-tight text-[10px] tracking-widest text-zinc-500 uppercase">
          <span>© 2026 NexusERP // ALL RIGHTS RESERVED</span>
          <span>BUILT FOR OPERATORS, NOT TOURISTS.</span>
        </div>
      </div>
    </footer>
  );
}
