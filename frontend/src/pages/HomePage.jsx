import MorphingHero from "../components/MorphingHero";
import StatsBand from "../components/StatsBand";
import ServicesSection from "../components/ServicesSection";
import ModulesGrid from "../components/ModulesGrid";
import IntegrationsSection from "../components/IntegrationsSection";
import IndustriesSection from "../components/IndustriesSection";
import MethodologySection from "../components/MethodologySection";
import Testimonials from "../components/Testimonials";
import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";

export default function HomePage() {
  const { active } = useCategory();
  return (
    <main data-testid="home-page">
      <MorphingHero />
      <StatsBand />
      <ServicesSection />
      <ModulesGrid />
      <IntegrationsSection />
      <IndustriesSection />

      {/* NEXUS teaser — links to dedicated page (the embedded chat now lives at /nexus, also reachable via the floating button) */}
      <section className="mx-auto max-w-7xl px-6 py-20" data-testid="ai-section">
        <div
          className="border p-10 sm:p-14 grid lg:grid-cols-2 gap-10 items-center"
          style={{ borderColor: `${active.accent}55`, backgroundColor: `${active.accent}0a` }}
        >
          <div>
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">NEXUS — AI CONSULTANT</div>
            <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter">
              Not sure if you need an ERP?
              <br />
              <span style={{ color: active.accent }}>Ask NEXUS.</span>
            </h2>
            <p className="text-zinc-300 mt-5 max-w-lg">
              NEXUS is our AI software consultant. Describe a real business problem — it will recommend the
              right solution: a full <strong>ERP</strong>, a focused <strong>OMS</strong> /{" "}
              <strong>IMS</strong>, a <strong>CRM</strong>, a ZOHO / marketplace integration, or a custom AI
              workflow. If you don't need a heavy ERP, NEXUS will say so.
            </p>
            <Link
              to="/nexus"
              data-testid="nexus-cta"
              className="mt-7 inline-flex font-mono-tight text-[11px] uppercase tracking-widest px-6 py-3 transition-transform hover:-translate-y-[1px]"
              style={{ backgroundColor: active.accent, color: "#09090b" }}
            >
              Open NEXUS Console →
            </Link>
          </div>

          <div className="border border-white/10 bg-zinc-950/60 p-5 font-mono-tight text-[12px] text-zinc-300 space-y-2.5">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: active.accent }} />
              <span style={{ color: active.accent }}>NEXUS ONLINE</span>
            </div>
            <p>
              <span className="text-zinc-500">YOU &gt;</span> We just need an order
              management system, not a full ERP.
            </p>
            <p>
              <span style={{ color: active.accent }}>NEXUS &gt;</span> Got it — start with our
              standalone OMS module. We can add IMS later if your inventory complexity grows.
              No ERP commitment needed.
            </p>
            <p>
              <span className="text-zinc-500">YOU &gt;</span> Can you integrate it with ZOHO and
              Eshipz?
            </p>
            <p>
              <span style={{ color: active.accent }}>NEXUS &gt;</span> Yes — we have native
              connectors for both. Live in 2 weeks.
            </p>
          </div>
        </div>
      </section>

      <MethodologySection />
      <Testimonials />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div
          className="border p-10 sm:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          style={{ borderColor: `${active.accent}66`, backgroundColor: `${active.accent}0d` }}
        >
          <div>
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">READY?</div>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-zinc-50">
              See ERPion run on your own data.
            </h3>
            <p className="text-zinc-400 mt-2">30-minute live demo. No deck. No fluff. We open the system.</p>
          </div>
          <Link
            to="/demo"
            data-testid="cta-strip-demo"
            className="self-start md:self-center font-mono-tight text-[11px] uppercase tracking-widest px-6 py-3 transition-transform hover:-translate-y-[1px]"
            style={{ backgroundColor: active.accent, color: "#09090b" }}
          >
            Schedule Demo →
          </Link>
        </div>
      </section>
    </main>
  );
}
