import { useState } from "react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminPage() {
  const [pwd, setPwd] = useState("");
  const [authed, setAuthed] = useState(false);
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async (password) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API}/leads`, {
        headers: { "X-Admin-Password": password },
      });
      setLeads(res.data);
      setAuthed(true);
    } catch (err) {
      setError(err?.response?.status === 401 ? "Wrong password." : "Could not load leads.");
    } finally {
      setLoading(false);
    }
  };

  if (!authed) {
    return (
      <main data-testid="admin-login" className="mx-auto max-w-md px-6 py-24">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// ADMIN.AUTH</div>
        <h1 className="font-display font-black text-4xl tracking-tighter mt-2">Restricted.</h1>
        <p className="text-zinc-400 mt-2">Enter admin password to view captured leads.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            load(pwd);
          }}
          className="mt-8 space-y-3"
        >
          <input
            data-testid="admin-pwd"
            type="password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            className="w-full bg-zinc-950 border border-white/10 px-3 py-3 text-sm text-zinc-100 focus:outline-none focus:border-white/40 font-mono-tight"
            placeholder="ADMIN PASSWORD"
          />
          {error && (
            <div
              data-testid="admin-error"
              role="alert"
              className="error border border-red-500/50 bg-red-500/10 text-red-300 font-mono-tight text-xs tracking-widest px-3 py-2"
            >
              ✕ {error}
            </div>
          )}
          <button
            data-testid="admin-login-btn"
            disabled={loading}
            className="w-full font-mono-tight text-[11px] uppercase tracking-widest px-6 py-3 bg-zinc-100 text-zinc-950 disabled:opacity-50"
          >
            {loading ? "AUTHENTICATING…" : "ENTER →"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main data-testid="admin-page" className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">// LEADS.LOG</div>
          <h1 className="font-display font-black text-4xl tracking-tighter mt-1">Captured leads</h1>
        </div>
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">
          TOTAL: <span className="text-zinc-100">{leads.length}</span>
        </div>
      </div>

      <div className="mt-8 border border-white/10 overflow-x-auto">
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
            {leads.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500 font-mono-tight">// NO LEADS YET</td></tr>
            )}
            {leads.map((l) => (
              <tr key={l.id} data-testid={`lead-row-${l.id}`} className="border-t border-white/5 hover:bg-zinc-900/40">
                <td className="px-4 py-3 font-mono-tight text-xs text-zinc-400">
                  {new Date(l.created_at).toLocaleString()}
                </td>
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
    </main>
  );
}
