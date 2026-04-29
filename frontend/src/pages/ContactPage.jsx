import LeadForm from "../components/LeadForm";

export default function ContactPage() {
  return (
    <main data-testid="contact-page" className="mx-auto max-w-5xl px-6 py-16">
      <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// CONTACT.CHANNEL</div>
      <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
        Open a channel.
      </h1>
      <p className="text-zinc-400 mt-3 max-w-2xl">
        Operators only. Tell us your domain and the bottleneck — we will route you to the right specialist.
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-4 mb-10">
        <Info l="HQ" v="Bengaluru, IN" sub="08:00 – 22:00 IST" />
        <Info l="EU OPS" v="Berlin, DE" sub="09:00 – 19:00 CET" />
        <Info l="SUPPORT" v="ops@nexuserp.io" sub="< 4h response · 24×7" />
      </div>

      <LeadForm source="contact" title="Tell us what's broken." />
    </main>
  );
}

function Info({ l, v, sub }) {
  return (
    <div className="border border-white/10 p-5">
      <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500">{l}</div>
      <div className="font-display font-bold text-xl mt-1 tracking-tight">{v}</div>
      <div className="text-sm text-zinc-400 mt-1">{sub}</div>
    </div>
  );
}
