import ServicesSection from "../components/ServicesSection";

export default function ServicesPage() {
  return (
    <main data-testid="services-page">
      <div className="mx-auto max-w-7xl px-6 pt-12">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// SERVICE.PILLARS</div>
        <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
          What we do — top to bottom.
        </h1>
        <p className="text-zinc-400 mt-3 max-w-2xl">
          From ERPNext custom modules and migrations to AI-powered workflows — one team, one accountable partner.
        </p>
      </div>
      <ServicesSection />
    </main>
  );
}
