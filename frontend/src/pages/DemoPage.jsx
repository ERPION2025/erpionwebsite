import LeadForm from "../components/LeadForm";

export default function DemoPage() {
  return (
    <main data-testid="demo-page" className="mx-auto max-w-5xl px-6 py-16">
      <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// DEMO.REQUEST</div>
      <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
        30 minutes. Live system. Your data.
      </h1>
      <p className="text-zinc-400 mt-3 max-w-2xl">
        We do not run slide decks. We open the system, run real flows on your sample data, and answer
        anything you throw at us.
      </p>

      <ul className="mt-8 grid sm:grid-cols-3 gap-3">
        {[
          "Live walk-through of selected modules",
          "Architecture & integration deep-dive",
          "Implementation timeline + fixed quote",
        ].map((b, i) => (
          <li key={i} className="border border-white/10 p-4 text-sm text-zinc-200 font-mono-tight tracking-wide">
            <span className="text-zinc-500 mr-2">0{i + 1}</span> {b}
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <LeadForm source="demo" title="Book your slot." subtitle="A specialist will confirm your slot within 24 hours." />
      </div>
    </main>
  );
}
