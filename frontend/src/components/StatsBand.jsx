export default function StatsBand() {
  const stats = [
    { v: "412", l: "ENTERPRISE CLIENTS" },
    { v: "37", l: "COUNTRIES DEPLOYED" },
    { v: "99.998%", l: "UPTIME — 4 YR ROLLING" },
    { v: "$1.4B", l: "TX PROCESSED / MONTH" },
  ];
  return (
    <section className="border-y border-white/10 bg-zinc-950/60" data-testid="stats-band">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
        {stats.map((s, i) => (
          <div key={i} className="px-4">
            <div className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-zinc-50">{s.v}</div>
            <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
