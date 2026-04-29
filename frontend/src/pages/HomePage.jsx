import MorphingHero from "../components/MorphingHero";
import StatsBand from "../components/StatsBand";
import ServicesSection from "../components/ServicesSection";
import ModulesGrid from "../components/ModulesGrid";
import IndustriesSection from "../components/IndustriesSection";
import MethodologySection from "../components/MethodologySection";
import AIConsoleTerminal from "../components/AIConsoleTerminal";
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
      <IndustriesSection />

      {/* AI Consultant section */}
      <section className="mx-auto max-w-7xl px-6 py-20" data-testid="ai-section">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">// 007 / NEXUS.AI</div>
            <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter">
              Talk to NEXUS. <br />
              <span style={{ color: active.accent }}>Get an ERPNext roadmap in 30 seconds.</span>
            </h2>
            <p className="text-zinc-400 mt-5 max-w-md">
              NEXUS is your in-house ERPNext consultant — powered by Claude Sonnet 4.5. Describe a real
              problem (a stockout, slow close, hiring crunch, courier mess). It will recommend exactly
              which ERPNext modules and ERPion services to deploy, in what order.
            </p>
            <ul className="mt-6 space-y-2 font-mono-tight text-[12px] text-zinc-300">
              <li className="flex gap-3"><span style={{ color: active.accent }}>▸</span> No login. No friction. No salesperson.</li>
              <li className="flex gap-3"><span style={{ color: active.accent }}>▸</span> Recommendations stay in your active vertical.</li>
              <li className="flex gap-3"><span style={{ color: active.accent }}>▸</span> Continue to demo when you're ready.</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <AIConsoleTerminal />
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
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">// READY?</div>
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
