import { useCategory } from "../context/CategoryContext";

const QUOTES = [
  {
    quote:
      "We collapsed 11 systems into NexusERP in 7 months. Month-end close went from 14 days to 3.",
    name: "Aarti Mehrotra",
    role: "CFO, Polaris Industries",
    cat: "accounts",
  },
  {
    quote:
      "The shop floor finally talks to the boardroom. OEE is up 27% and we haven't bought a single bolt-on.",
    name: "Lukas Bauer",
    role: "VP Operations, Hangar Forge",
    cat: "manufacturing",
  },
  {
    quote:
      "Demand sensing alone paid for the deal. Stockouts dropped 62% in our first peak season.",
    name: "Priya Raghavan",
    role: "Head of SCM, Northbloom Retail",
    cat: "scm",
  },
];

export default function Testimonials() {
  const { active } = useCategory();
  return (
    <section data-testid="testimonials" className="mx-auto max-w-7xl px-6 py-20">
      <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">// 004 / FIELD.REPORTS</div>
      <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter">From operators who run real P&Ls.</h2>

      <div className="grid md:grid-cols-3 gap-4 mt-10">
        {QUOTES.map((q, i) => (
          <article
            key={i}
            data-testid={`testimonial-${i}`}
            className="border border-white/10 bg-zinc-900/30 p-6 hover:bg-zinc-900/50 transition-colors"
          >
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-4">
              FIELD-LOG / {q.cat.toUpperCase()}
            </div>
            <p className="font-display text-xl tracking-tight leading-snug text-zinc-100">
              "{q.quote}"
            </p>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
              <div
                className="h-9 w-9 grid place-items-center font-mono-tight text-[11px]"
                style={{ backgroundColor: active.accent, color: "#09090b" }}
              >
                {q.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-100">{q.name}</div>
                <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500">{q.role}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
