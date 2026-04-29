import { Link } from "react-router-dom";
import { useCategory } from "../context/CategoryContext";

const TIERS = [
  {
    code: "TIER-01",
    name: "Operator",
    price: "$1,200",
    period: "/mo",
    blurb: "For single-vertical teams up to 50 seats.",
    features: ["Any 2 modules", "50 seats included", "Standard SLA — 99.5%", "Email support"],
    cta: "Start Operator",
  },
  {
    code: "TIER-02",
    name: "Command",
    price: "$3,800",
    period: "/mo",
    blurb: "For multi-vertical mid-market — 200 seats, 4 entities.",
    features: ["Any 5 modules", "200 seats included", "99.9% SLA", "AI Consultant unlimited", "Dedicated CSM"],
    cta: "Choose Command",
    highlight: true,
  },
  {
    code: "TIER-03",
    name: "Sovereign",
    price: "Custom",
    period: "",
    blurb: "Enterprise & regulated industries — unlimited everything.",
    features: ["All 8 modules", "Unlimited seats", "99.998% SLA", "Private cloud / on-prem", "24×7 NOC"],
    cta: "Talk to Sales",
  },
];

export default function PricingPage() {
  const { active } = useCategory();
  return (
    <main data-testid="pricing-page" className="mx-auto max-w-7xl px-6 py-16">
      <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// PRICING.MATRIX</div>
      <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
        Three tiers. Eight modules. Zero surprise invoices.
      </h1>
      <p className="text-zinc-400 mt-4 max-w-2xl">
        Pricing scales with seats and modules — never with line-items. Implementation is a fixed quote, never time-and-materials.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mt-12">
        {TIERS.map((t) => (
          <div
            key={t.code}
            data-testid={`pricing-${t.name.toLowerCase()}`}
            className="relative border bg-zinc-900/30 p-7"
            style={{
              borderColor: t.highlight ? active.accent : "rgba(255,255,255,0.08)",
              backgroundColor: t.highlight ? `${active.accent}0d` : undefined,
            }}
          >
            {t.highlight && (
              <span
                className="absolute -top-3 left-7 font-mono-tight text-[10px] tracking-widest px-2 py-1"
                style={{ backgroundColor: active.accent, color: "#09090b" }}
              >
                MOST DEPLOYED
              </span>
            )}
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500">{t.code}</div>
            <div className="font-display font-bold text-3xl mt-2 tracking-tight">{t.name}</div>
            <p className="text-sm text-zinc-400 mt-2">{t.blurb}</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-display font-black text-5xl tracking-tighter" style={{ color: t.highlight ? active.accent : "#fafafa" }}>
                {t.price}
              </span>
              <span className="font-mono-tight text-xs text-zinc-500">{t.period}</span>
            </div>
            <ul className="mt-6 space-y-2">
              {t.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-zinc-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0" style={{ backgroundColor: active.accent }} />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/demo"
              data-testid={`pricing-cta-${t.name.toLowerCase()}`}
              className="mt-7 inline-flex font-mono-tight text-[11px] uppercase tracking-widest px-5 py-3 transition-transform hover:-translate-y-[1px]"
              style={{
                backgroundColor: t.highlight ? active.accent : "transparent",
                color: t.highlight ? "#09090b" : "#fafafa",
                border: t.highlight ? "none" : "1px solid rgba(255,255,255,0.15)",
              }}
            >
              {t.cta} →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
