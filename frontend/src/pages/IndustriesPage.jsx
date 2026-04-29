import IndustriesSection from "../components/IndustriesSection";

export default function IndustriesPage() {
  return (
    <main data-testid="industries-page">
      <div className="mx-auto max-w-7xl px-6 pt-12">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// INDUSTRIES</div>
        <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
          Industry-specific ERPNext.
        </h1>
        <p className="text-zinc-400 mt-3 max-w-2xl">
          Pre-configured deployments for the industries we know best — logistics, construction, e-commerce and manufacturing.
        </p>
      </div>
      <IndustriesSection />
    </main>
  );
}
