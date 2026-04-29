import { CATEGORIES } from "../data/categories";

const STORIES = [
  {
    id: "polaris",
    company: "Polaris Industries",
    sector: "Manufacturing",
    headline: "11 systems → 1 NexusERP. Month-end close 14d → 3d.",
    pull: "We finally know what our shop floor costs us, in real time.",
    metrics: [
      { l: "MONTH-CLOSE", v: "3d" }, { l: "OEE", v: "+27%" }, { l: "SAVINGS", v: "$4.1M/yr" },
    ],
    cat: "manufacturing",
  },
  {
    id: "northbloom",
    company: "Northbloom Retail",
    sector: "Apparel & SCM",
    headline: "Demand sensing alone paid for the entire deal in 8 months.",
    pull: "We dropped stockouts 62% in our first peak — without adding a single planner.",
    metrics: [
      { l: "STOCKOUT", v: "-62%" }, { l: "FORECAST", v: "94%" }, { l: "MARKDOWN", v: "-24%" },
    ],
    cat: "scm",
  },
  {
    id: "vector-logistics",
    company: "Vector Logistics",
    sector: "Logistics",
    headline: "Fleet of 1,200 trucks. One control tower.",
    pull: "On-time delivery is now a contract clause we never lose.",
    metrics: [
      { l: "ON-TIME", v: "98.4%" }, { l: "FUEL", v: "-13%" }, { l: "COST/MILE", v: "-21%" },
    ],
    cat: "logistics",
  },
  {
    id: "global-care",
    company: "Global Care Electronics",
    sector: "After Sales / CRM",
    headline: "10K tickets / month, one queue. NPS jumped from +18 to +62.",
    pull: "Customer queries, returns, replacements and renewals — all unified. Our CSAT is the highest it's ever been.",
    metrics: [
      { l: "TICKETS", v: "98% resolved" }, { l: "FCR", v: "84%" }, { l: "NPS", v: "+62" },
    ],
    cat: "after-sales",
  },
];

export default function CaseStudiesPage() {
  return (
    <main data-testid="case-studies-page" className="mx-auto max-w-7xl px-6 py-16">
      <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">FIELD REPORTS</div>
      <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
        Operators winning real fights.
      </h1>

      <div className="grid md:grid-cols-2 gap-4 mt-12">
        {STORIES.map((s) => {
          const c = CATEGORIES.find((x) => x.id === s.cat);
          return (
            <article
              key={s.id}
              data-testid={`case-${s.id}`}
              className="border border-white/10 bg-zinc-900/40 p-7 hover:bg-zinc-900/60 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tight text-[10px] tracking-widest text-zinc-500">CASE / {s.id.toUpperCase()}</span>
                <span className="font-mono-tight text-[10px] tracking-widest" style={{ color: c.accent }}>
                  ● {s.sector.toUpperCase()}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl tracking-tight mt-3">{s.company}</h3>
              <p className="font-display text-xl text-zinc-100 tracking-tight mt-2">{s.headline}</p>
              <p className="text-sm text-zinc-400 mt-3 italic">"{s.pull}"</p>

              <div className="grid grid-cols-3 gap-2 mt-5">
                {s.metrics.map((m) => (
                  <div key={m.l} className="border border-white/10 p-3">
                    <div className="font-mono-tight text-[9px] tracking-widest text-zinc-500">{m.l}</div>
                    <div className="font-display font-bold text-xl mt-1" style={{ color: c.accent }}>{m.v}</div>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
