import LeadForm from "../components/LeadForm";
import { useContent } from "../hooks/useContent";

export default function ContactPage() {
  const { content } = useContent();
  const c = content?.contact || { address_lines: [], phones: [], emails: [], hours: [] };

  return (
    <main data-testid="contact-page" className="mx-auto max-w-5xl px-6 py-16">
      <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// CONTACT.CHANNEL</div>
      <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">Get in touch.</h1>
      <p className="text-zinc-400 mt-3 max-w-2xl">
        Ready to transform your business with ERPion? Tell us your domain and the bottleneck — we'll route you to the right specialist.
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-4 mb-10">
        <Info l="OFFICE">
          {(c.address_lines || []).map((line, i) => (
            <div key={i} className={i === 0 ? "font-display font-bold text-xl tracking-tight text-zinc-50" : "text-sm text-zinc-400"}>
              {line}
            </div>
          ))}
        </Info>
        <Info l="PHONES">
          {(c.phones || []).map((p) => (
            <div key={p} className="font-display font-bold text-xl tracking-tight text-zinc-50">
              <a href={`tel:${p}`} className="hover:text-accent-dynamic">{p}</a>
            </div>
          ))}
          {(c.hours || []).map((h, i) => (
            <div key={i} className="font-mono-tight text-[10px] text-zinc-500 mt-1">{h}</div>
          ))}
        </Info>
        <Info l="EMAILS">
          {(c.emails || []).map((e) => (
            <div key={e} className="font-display font-bold text-xl tracking-tight text-zinc-50">
              <a href={`mailto:${e}`} className="hover:text-accent-dynamic">{e}</a>
            </div>
          ))}
        </Info>
      </div>

      <LeadForm source="contact" title="Send Us a Message" />
    </main>
  );
}

function Info({ l, children }) {
  return (
    <div className="border border-white/10 p-5">
      <div className="font-mono-tight text-[10px] tracking-widest text-zinc-500 mb-2">{l}</div>
      {children}
    </div>
  );
}
