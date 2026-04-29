import AIConsoleTerminal from "../components/AIConsoleTerminal";
import { useCategory } from "../context/CategoryContext";
import { Link } from "react-router-dom";

export default function NexusPage() {
  const { active } = useCategory();
  return (
    <main data-testid="nexus-page" className="relative">
      <div className="absolute inset-0 radial-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <section className="relative mx-auto max-w-5xl px-6 pt-14 pb-20">
        <Link
          to="/"
          data-testid="nexus-back"
          className="font-mono-tight text-[11px] tracking-widest text-zinc-400 hover:text-zinc-50 inline-flex items-center gap-2"
        >
          ← BACK TO HOME
        </Link>

        <div className="mt-6 flex items-start gap-4">
          <div
            className="h-14 w-14 grid place-items-center font-display font-black text-xl"
            style={{ backgroundColor: active.accent, color: "#09090b" }}
          >
            NX
          </div>
          <div>
            <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">
              SOFTWARE CONSULTANT • CLAUDE SONNET 4.5
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tighter mt-1">
              NEXUS
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-zinc-300 text-base sm:text-lg">
          <span className="font-display font-bold text-zinc-100">
            Tell me your business problem. I'll recommend the right software.
          </span>{" "}
          Whether you need a full <span style={{ color: active.accent }}>ERP</span>, a focused{" "}
          <span style={{ color: active.accent }}>OMS</span>, an{" "}
          <span style={{ color: active.accent }}>IMS</span>, a CRM, an integration with
          ZOHO/Unicommerce/Eshipz, or a custom AI workflow — I'll match you to the right ERPion solution.
          If you don't need a heavy ERP, I'll say so.
        </p>

        <ul className="mt-6 grid sm:grid-cols-3 gap-2">
          {[
            "ERP — full operations",
            "OMS — order management",
            "IMS — inventory only",
            "CRM / After-sales",
            "ZOHO / Marketplace integrations",
            "Custom AI workflows",
          ].map((b) => (
            <li
              key={b}
              className="font-mono-tight text-[11px] tracking-wide text-zinc-300 border border-white/10 px-3 py-2"
            >
              <span style={{ color: active.accent }}>▸</span> {b}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <AIConsoleTerminal />
        </div>

        <div
          className="mt-10 border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          style={{ borderColor: `${active.accent}66`, backgroundColor: `${active.accent}0d` }}
        >
          <div>
            <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">READY TO MOVE?</div>
            <div className="font-display font-black text-xl tracking-tight text-zinc-50 mt-1">
              Book a 30-minute live demo with our specialists.
            </div>
          </div>
          <Link
            to="/demo"
            data-testid="nexus-cta-demo"
            className="font-mono-tight text-[11px] uppercase tracking-widest px-6 py-3"
            style={{ backgroundColor: active.accent, color: "#09090b" }}
          >
            Schedule Demo →
          </Link>
        </div>
      </section>
    </main>
  );
}
