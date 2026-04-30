import { useContent } from "../hooks/useContent";

export default function StatsBand() {
  const { content } = useContent();
  const stats = content?.stats || [];
  if (!stats.length) return null;
  return (
    <section className="border-y border-ink/10 bg-paper-soft" data-testid="stats-band">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-ink/10">
        {stats.map((s, i) => (
          <div key={i} className="px-4">
            <div className="font-display font-black text-3xl sm:text-4xl tracking-tighter text-ink">{s.value}</div>
            <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
