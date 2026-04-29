import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useContent, saveSection, resetSection } from "../hooks/useContent";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const SCHEMAS = {
  brand: {
    label: "Brand",
    type: "object",
    fields: [
      { key: "name", label: "Name", type: "text" },
      { key: "legal_name", label: "Legal Name", type: "text" },
      { key: "short", label: "Short", type: "text" },
      { key: "mark", label: "Logo Mark (2 chars)", type: "text" },
      { key: "tagline_short", label: "Footer Tagline", type: "text" },
    ],
  },
  hero: {
    label: "Hero",
    type: "object",
    fields: [
      { key: "kicker", label: "Kicker", type: "text" },
      { key: "title_line_1", label: "Title Line 1", type: "text" },
      { key: "title_line_2", label: "Title Line 2 (morphing)", type: "text" },
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "textarea" },
      { key: "cta_primary", label: "Primary CTA", type: "text" },
      { key: "cta_secondary", label: "Secondary CTA", type: "text" },
      { key: "badges", label: "Trust badges", type: "list-strings" },
    ],
  },
  services: {
    label: "Services",
    type: "list",
    item: {
      fields: [
        { key: "id", label: "ID", type: "text" },
        { key: "code", label: "Code", type: "text" },
        { key: "title", label: "Title", type: "text" },
        { key: "summary", label: "Summary", type: "textarea" },
        { key: "bullets", label: "Bullets", type: "list-strings" },
        { key: "accent", label: "Accent (#hex)", type: "text" },
      ],
    },
    blank: { id: "new-service", code: "SVC-XX", title: "New Service", summary: "", bullets: [], accent: "#f59e0b" },
  },
  modules: {
    label: "ERPNext Modules",
    type: "list",
    item: {
      fields: [
        { key: "id", label: "ID", type: "text" },
        { key: "code", label: "Code", type: "text" },
        { key: "name", label: "Name", type: "text" },
        { key: "tagline", label: "Tagline", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "accent", label: "Accent (#hex)", type: "text" },
        { key: "visual", label: "Visual (gears|network|pipeline|ledger|people|routes|console|fabric)", type: "text" },
        { key: "features", label: "Features", type: "list-strings" },
        { key: "metrics", label: "Metrics", type: "list-kv", keys: ["label", "value"] },
      ],
    },
    blank: { id: "new-mod", code: "MOD-XX", name: "New Module", tagline: "", description: "", accent: "#f59e0b", visual: "gears", features: [], metrics: [] },
  },
  industries: {
    label: "Industries",
    type: "list",
    item: {
      fields: [
        { key: "id", label: "ID", type: "text" },
        { key: "title", label: "Title", type: "text" },
        { key: "summary", label: "Summary", type: "textarea" },
        { key: "outcomes", label: "Outcomes", type: "list-strings" },
        { key: "accent", label: "Accent (#hex)", type: "text" },
      ],
    },
    blank: { id: "new-ind", title: "New Industry", summary: "", outcomes: [], accent: "#3b82f6" },
  },
  methodology: {
    label: "Methodology",
    type: "list",
    item: {
      fields: [
        { key: "step", label: "Step #", type: "number" },
        { key: "title", label: "Title", type: "text" },
        { key: "summary", label: "Summary", type: "textarea" },
      ],
    },
    blank: { step: 1, title: "", summary: "" },
  },
  testimonials: {
    label: "Testimonials",
    type: "list",
    item: {
      fields: [
        { key: "id", label: "ID", type: "text" },
        { key: "quote", label: "Quote", type: "textarea" },
        { key: "name", label: "Name", type: "text" },
        { key: "role", label: "Role", type: "text" },
      ],
    },
    blank: { id: `t-${Date.now()}`, quote: "", name: "", role: "" },
  },
  pricing_tiers: {
    label: "Pricing",
    type: "list",
    item: {
      fields: [
        { key: "id", label: "ID", type: "text" },
        { key: "code", label: "Code", type: "text" },
        { key: "name", label: "Name", type: "text" },
        { key: "price", label: "Price", type: "text" },
        { key: "period", label: "Period (e.g. /mo)", type: "text" },
        { key: "blurb", label: "Blurb", type: "textarea" },
        { key: "features", label: "Features", type: "list-strings" },
        { key: "cta", label: "CTA Text", type: "text" },
        { key: "highlight", label: "Highlight tier", type: "boolean" },
      ],
    },
    blank: { id: "new-tier", code: "TIER-XX", name: "New Tier", price: "₹0", period: "/mo", blurb: "", features: [], cta: "Choose", highlight: false },
  },
  contact: {
    label: "Contact",
    type: "object",
    fields: [
      { key: "address_lines", label: "Address Lines", type: "list-strings" },
      { key: "phones", label: "Phones", type: "list-strings" },
      { key: "emails", label: "Emails", type: "list-strings" },
      { key: "hours", label: "Hours", type: "list-strings" },
    ],
  },
  integrations: {
    label: "Integrations",
    type: "object",
    fields: [
      { key: "title", label: "Section Title", type: "text" },
      { key: "subtitle", label: "Section Subtitle", type: "textarea" },
      { key: "items", label: "Integration Items (id|name|category|summary|accent)", type: "list-kv", keys: ["id", "name", "category", "summary", "accent"] },
    ],
  },
  stats: {
    label: "Stats Band",
    type: "list",
    item: {
      fields: [
        { key: "value", label: "Value", type: "text" },
        { key: "label", label: "Label", type: "text" },
      ],
    },
    blank: { value: "", label: "" },
  },
};

const TABS = [
  { key: "leads", label: "Leads" },
  ...Object.keys(SCHEMAS).map((k) => ({ key: k, label: SCHEMAS[k].label })),
];

export default function AdminPage() {
  const [pwd, setPwd] = useState(localStorage.getItem("erpion_admin_pwd") || "");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("leads");

  const tryLogin = async (password) => {
    setBusy(true);
    setError("");
    try {
      await axios.get(`${API}/leads`, { headers: { "X-Admin-Password": password } });
      localStorage.setItem("erpion_admin_pwd", password);
      setAuthed(true);
    } catch (err) {
      setError(err?.response?.status === 401 ? "Wrong password." : "Could not authenticate.");
    } finally {
      setBusy(false);
    }
  };

  // auto-login if we have stored pwd
  useEffect(() => {
    if (pwd && !authed) tryLogin(pwd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = () => {
    localStorage.removeItem("erpion_admin_pwd");
    setAuthed(false);
    setPwd("");
  };

  if (!authed) {
    return (
      <main data-testid="admin-login" className="mx-auto max-w-md px-6 py-24">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">ADMIN AUTH</div>
        <h1 className="font-display font-black text-4xl tracking-tighter mt-2">Restricted.</h1>
        <p className="text-zinc-400 mt-2">Enter admin password to manage site content & view leads.</p>
        <form onSubmit={(e) => { e.preventDefault(); tryLogin(pwd); }} className="mt-8 space-y-3">
          <input
            data-testid="admin-pwd"
            type="password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            className="w-full bg-zinc-950 border border-white/10 px-3 py-3 text-sm text-zinc-100 focus:outline-none focus:border-white/40 font-mono-tight"
            placeholder="ADMIN PASSWORD"
          />
          {error && (
            <div data-testid="admin-error" role="alert" className="error border border-red-500/50 bg-red-500/10 text-red-300 font-mono-tight text-xs tracking-widest px-3 py-2">
              ✕ {error}
            </div>
          )}
          <button
            data-testid="admin-login-btn"
            disabled={busy}
            className="w-full font-mono-tight text-[11px] uppercase tracking-widest px-6 py-3 bg-zinc-100 text-zinc-950 disabled:opacity-50"
          >
            {busy ? "AUTHENTICATING…" : "ENTER →"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main data-testid="admin-page" className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">CMS CONTROL</div>
          <h1 className="font-display font-black text-4xl tracking-tighter mt-1">ERPion Admin</h1>
        </div>
        <button
          data-testid="admin-logout"
          onClick={logout}
          className="font-mono-tight text-[10px] tracking-widest border border-white/10 px-3 py-2 text-zinc-400 hover:text-zinc-50"
        >
          LOGOUT →
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-8 border-b border-white/10 overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {TABS.map((t) => (
            <button
              key={t.key}
              data-testid={`tab-${t.key}`}
              onClick={() => setTab(t.key)}
              className="font-mono-tight text-[11px] tracking-widest uppercase px-4 py-3 transition-colors"
              style={{
                color: tab === t.key ? "#09090b" : "#a1a1aa",
                backgroundColor: tab === t.key ? "var(--accent-color)" : "transparent",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {tab === "leads" ? <LeadsTab pwd={pwd} /> : <ContentEditor key={tab} section={tab} pwd={pwd} />}
      </div>
    </main>
  );
}

// ---------- Leads tab ----------

function LeadsTab({ pwd }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/leads`, { headers: { "X-Admin-Password": pwd } })
      .then((r) => setLeads(r.data))
      .catch(() => toast.error("Could not load leads"))
      .finally(() => setLoading(false));
  }, [pwd]);

  return (
    <div data-testid="leads-tab">
      <div className="flex items-center justify-between mb-4">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">
          TOTAL: <span className="text-zinc-100">{leads.length}</span>
        </div>
      </div>
      <div className="border border-white/10 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-zinc-900/60 text-zinc-400 font-mono-tight text-[10px] tracking-widest">
            <tr>
              <th className="px-4 py-3 text-left">WHEN</th>
              <th className="px-4 py-3 text-left">SOURCE</th>
              <th className="px-4 py-3 text-left">NAME</th>
              <th className="px-4 py-3 text-left">EMAIL</th>
              <th className="px-4 py-3 text-left">COMPANY</th>
              <th className="px-4 py-3 text-left">DOMAIN</th>
              <th className="px-4 py-3 text-left">MESSAGE</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500 font-mono-tight">// LOADING…</td></tr>}
            {!loading && leads.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500 font-mono-tight">NO LEADS YET</td></tr>
            )}
            {leads.map((l) => (
              <tr key={l.id} data-testid={`lead-row-${l.id}`} className="border-t border-white/5 hover:bg-zinc-900/40">
                <td className="px-4 py-3 font-mono-tight text-xs text-zinc-400">{new Date(l.created_at).toLocaleString()}</td>
                <td className="px-4 py-3 font-mono-tight text-xs uppercase text-zinc-300">{l.source}</td>
                <td className="px-4 py-3 text-zinc-100">{l.name}</td>
                <td className="px-4 py-3 text-zinc-300">{l.email}</td>
                <td className="px-4 py-3 text-zinc-300">{l.company || "—"}</td>
                <td className="px-4 py-3 text-zinc-300">{l.category || "—"}</td>
                <td className="px-4 py-3 text-zinc-400 max-w-xs truncate">{l.message || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Content editor ----------

function ContentEditor({ section, pwd }) {
  const { content, refresh } = useContent();
  const schema = SCHEMAS[section];
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (content && content[section] !== undefined) {
      setDraft(JSON.parse(JSON.stringify(content[section])));
    }
  }, [content, section]);

  const dirty = useMemo(() => {
    if (!content) return false;
    return JSON.stringify(draft) !== JSON.stringify(content[section]);
  }, [draft, content, section]);

  if (!schema) return <div className="text-zinc-400">No schema</div>;
  if (draft === null) return <div className="text-zinc-400 font-mono-tight text-sm">LOADING…</div>;

  const onSave = async () => {
    setSaving(true);
    try {
      await saveSection(section, draft, pwd);
      await refresh();
      toast.success(`${schema.label} saved.`);
    } catch (err) {
      toast.error("Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const onReset = async () => {
    if (!window.confirm(`Reset ${schema.label} to default? This will overwrite your changes.`)) return;
    setSaving(true);
    try {
      await resetSection(section, pwd);
      await refresh();
      toast.success(`${schema.label} reset to default.`);
    } catch (err) {
      toast.error("Reset failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div data-testid={`editor-${section}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-black text-2xl tracking-tighter">Edit {schema.label}</h2>
        <div className="flex gap-2">
          <button
            onClick={onReset}
            disabled={saving}
            data-testid="reset-btn"
            className="font-mono-tight text-[10px] tracking-widest border border-white/10 px-4 py-2 text-zinc-400 hover:text-zinc-50 disabled:opacity-50"
          >
            RESET DEFAULT
          </button>
          <button
            onClick={onSave}
            disabled={saving || !dirty}
            data-testid="save-btn"
            className="font-mono-tight text-[11px] tracking-widest px-5 py-2 disabled:opacity-40"
            style={{ backgroundColor: "var(--accent-color)", color: "#09090b" }}
          >
            {saving ? "SAVING…" : dirty ? "SAVE CHANGES" : "SAVED"}
          </button>
        </div>
      </div>

      {schema.type === "object" && (
        <ObjectForm fields={schema.fields} value={draft} onChange={setDraft} />
      )}

      {schema.type === "list" && (
        <ListEditor schema={schema} value={draft} onChange={setDraft} />
      )}
    </div>
  );
}

// ---------- Object & list form helpers ----------

function ObjectForm({ fields, value, onChange }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {fields.map((f) => (
        <div key={f.key} className={f.type === "textarea" || f.type === "list-strings" || f.type === "list-kv" ? "sm:col-span-2" : ""}>
          <label className="font-mono-tight text-[10px] tracking-widest text-zinc-500">{f.label}</label>
          <FieldInput
            field={f}
            value={value[f.key]}
            onChange={(v) => onChange({ ...value, [f.key]: v })}
          />
        </div>
      ))}
    </div>
  );
}

function ListEditor({ schema, value, onChange }) {
  const list = Array.isArray(value) ? value : [];
  const setItem = (idx, item) => {
    const next = [...list];
    next[idx] = item;
    onChange(next);
  };
  const removeItem = (idx) => {
    if (!window.confirm("Delete this item?")) return;
    onChange(list.filter((_, i) => i !== idx));
  };
  const addItem = () => {
    onChange([...list, JSON.parse(JSON.stringify(schema.blank || {}))]);
  };
  const moveItem = (idx, dir) => {
    const next = [...list];
    const j = idx + dir;
    if (j < 0 || j >= next.length) return;
    [next[idx], next[j]] = [next[j], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {list.map((item, idx) => (
        <details key={idx} className="border border-white/10 bg-zinc-900/30 group" open={list.length <= 4}>
          <summary className="cursor-pointer flex items-center justify-between px-4 py-3 font-mono-tight text-[11px] tracking-widest text-zinc-300 hover:bg-zinc-900/50">
            <span>
              <span className="text-zinc-500">#{idx + 1}</span>{" "}
              {item.title || item.name || item.id || item.label || `Item ${idx + 1}`}
            </span>
            <span className="flex items-center gap-1">
              <button onClick={(e) => { e.preventDefault(); moveItem(idx, -1); }} className="px-2 py-1 hover:text-zinc-50">↑</button>
              <button onClick={(e) => { e.preventDefault(); moveItem(idx, 1); }} className="px-2 py-1 hover:text-zinc-50">↓</button>
              <button onClick={(e) => { e.preventDefault(); removeItem(idx); }} className="px-2 py-1 text-red-400 hover:text-red-300">DEL</button>
            </span>
          </summary>
          <div className="px-4 py-4 border-t border-white/5">
            <ObjectForm fields={schema.item.fields} value={item} onChange={(v) => setItem(idx, v)} />
          </div>
        </details>
      ))}
      <button
        onClick={addItem}
        data-testid="add-item-btn"
        className="font-mono-tight text-[11px] tracking-widest border border-dashed border-white/20 px-5 py-3 text-zinc-300 hover:text-zinc-50 hover:border-white/40 w-full"
      >
        + ADD NEW
      </button>
    </div>
  );
}

function FieldInput({ field, value, onChange }) {
  const cls = "w-full mt-1 bg-zinc-950 border border-white/10 px-3 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-white/40";

  if (field.type === "textarea") {
    return <textarea rows={3} className={`${cls} resize-none`} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
  }
  if (field.type === "boolean") {
    return (
      <div className="mt-1">
        <button
          type="button"
          onClick={() => onChange(!value)}
          className="font-mono-tight text-[10px] tracking-widest border border-white/10 px-3 py-2"
          style={{ backgroundColor: value ? "var(--accent-color)" : "transparent", color: value ? "#09090b" : "#a1a1aa" }}
        >
          {value ? "✓ ON" : "○ OFF"}
        </button>
      </div>
    );
  }
  if (field.type === "number") {
    return (
      <input
        type="number"
        className={cls}
        value={value ?? 0}
        onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)}
      />
    );
  }
  if (field.type === "list-strings") {
    const arr = Array.isArray(value) ? value : [];
    return (
      <div className="space-y-2 mt-1">
        {arr.map((s, i) => (
          <div key={i} className="flex gap-2">
            <input
              className={cls}
              value={s}
              onChange={(e) => {
                const next = [...arr];
                next[i] = e.target.value;
                onChange(next);
              }}
            />
            <button
              type="button"
              onClick={() => onChange(arr.filter((_, j) => j !== i))}
              className="font-mono-tight text-[10px] tracking-widest text-red-400 px-3 border border-white/10"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...arr, ""])}
          className="font-mono-tight text-[10px] tracking-widest border border-dashed border-white/15 px-3 py-2 text-zinc-400 hover:text-zinc-50"
        >
          + ADD
        </button>
      </div>
    );
  }
  if (field.type === "list-kv") {
    const arr = Array.isArray(value) ? value : [];
    const keys = field.keys || ["label", "value"];
    return (
      <div className="space-y-2 mt-1">
        {arr.map((kv, i) => (
          <div key={i} className="flex gap-2">
            {keys.map((k) => (
              <input
                key={k}
                placeholder={k}
                className={cls}
                value={kv[k] || ""}
                onChange={(e) => {
                  const next = [...arr];
                  next[i] = { ...next[i], [k]: e.target.value };
                  onChange(next);
                }}
              />
            ))}
            <button
              type="button"
              onClick={() => onChange(arr.filter((_, j) => j !== i))}
              className="font-mono-tight text-[10px] tracking-widest text-red-400 px-3 border border-white/10"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...arr, Object.fromEntries(keys.map((k) => [k, ""]))])}
          className="font-mono-tight text-[10px] tracking-widest border border-dashed border-white/15 px-3 py-2 text-zinc-400 hover:text-zinc-50"
        >
          + ADD
        </button>
      </div>
    );
  }
  return <input type="text" className={cls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
}
