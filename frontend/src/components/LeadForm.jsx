import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useCategory } from "../context/CategoryContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function LeadForm({ source = "contact", title, subtitle }) {
  const { active, categories } = useCategory();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    category: active.id,
    message: "",
  });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Name and email are required.");
      return;
    }
    setBusy(true);
    try {
      await axios.post(`${API}/leads`, { ...form, source });
      setDone(true);
      toast.success("Submitted. Our team will be in touch within 24 hours.");
    } catch (err) {
      toast.error("Could not submit. Try again.");
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div data-testid="lead-success" className="border p-10 text-center" style={{ borderColor: active.accent }}>
        <div className="font-mono-tight text-[11px] tracking-widest" style={{ color: active.accent }}>● TRANSMISSION RECEIVED</div>
        <h3 className="font-display font-black text-3xl tracking-tighter mt-3 text-zinc-50">You're in the queue.</h3>
        <p className="text-zinc-400 mt-2">Expect a reply from our team in under 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} data-testid="lead-form" className="border border-white/10 bg-zinc-900/30 p-7 space-y-4">
      <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// {source.toUpperCase()}.FORM</div>
      <h2 className="font-display font-black text-3xl tracking-tighter">{title}</h2>
      {subtitle && <p className="text-zinc-400 -mt-2">{subtitle}</p>}

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="NAME *" name="name" form={form} setForm={setForm} testId="lead-name" />
        <Field label="EMAIL *" name="email" type="email" form={form} setForm={setForm} testId="lead-email" />
        <Field label="COMPANY" name="company" form={form} setForm={setForm} testId="lead-company" />
        <Field label="PHONE" name="phone" form={form} setForm={setForm} testId="lead-phone" />
        <div className="sm:col-span-2">
          <label className="font-mono-tight text-[10px] tracking-widest text-zinc-500">DOMAIN</label>
          <select
            data-testid="lead-category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full mt-1 bg-zinc-950 border border-white/10 px-3 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-white/40"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="font-mono-tight text-[10px] tracking-widest text-zinc-500">MESSAGE</label>
          <textarea
            data-testid="lead-message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            className="w-full mt-1 bg-zinc-950 border border-white/10 px-3 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-white/40 resize-none"
            placeholder="What problem are you trying to solve?"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={busy}
        data-testid="lead-submit"
        className="font-mono-tight text-[11px] uppercase tracking-widest px-6 py-3 disabled:opacity-50 transition-transform hover:-translate-y-[1px]"
        style={{ backgroundColor: active.accent, color: "#09090b" }}
      >
        {busy ? "TRANSMITTING…" : "SUBMIT →"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", form, setForm, testId }) {
  return (
    <div>
      <label className="font-mono-tight text-[10px] tracking-widest text-zinc-500">{label}</label>
      <input
        data-testid={testId}
        type={type}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="w-full mt-1 bg-zinc-950 border border-white/10 px-3 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-white/40"
      />
    </div>
  );
}
