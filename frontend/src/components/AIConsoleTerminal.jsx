import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useCategory } from "../context/CategoryContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const sid = () =>
  (typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `sess-${Date.now()}-${Math.random().toString(36).slice(2)}`);

export default function AIConsoleTerminal() {
  const { active } = useCategory();
  const [sessionId] = useState(sid);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello — I am NEXUS, your software consultant. Tell me your business problem and I'll recommend the right solution: ERP, OMS, IMS, CRM, ZOHO/marketplace integration, or a custom AI workflow.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, busy]);

  const send = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setBusy(true);
    try {
      const res = await axios.post(`${API}/chat`, {
        session_id: sessionId,
        message: text,
        category: active.id,
      });
      setMessages((m) => [...m, { role: "assistant", content: res.data.reply }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Sorry — I couldn't reach the server. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const suggestions = [
    "We just need an order management system, not a full ERP. What do you suggest?",
    "We're losing 12% to stockouts every quarter — IMS or full ERP?",
    "We use ZOHO Books today. Can you integrate it with marketplaces and couriers?",
  ];

  return (
    <div
      data-testid="ai-console-terminal"
      className="paper-card overflow-hidden"
      style={{ boxShadow: `0 12px 40px ${active.accent}20, 0 1px 0 rgba(255,255,255,0.6) inset` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink/10 bg-paper-soft">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
            <span
              className="h-2.5 w-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: active.accent }}
            />
          </div>
          <span className="font-mono-tight text-[10px] tracking-widest text-ink-soft">
            NEXUS CONSULT • SESSION {sessionId.slice(0, 8)}
          </span>
        </div>
        <span className="font-mono-tight text-[10px] tracking-widest" style={{ color: active.accent }}>
          ● {active.name.toUpperCase()}
        </span>
      </div>

      {/* Transcript */}
      <div ref={scrollRef} className="h-[340px] overflow-y-auto p-5 space-y-4 font-mono-tight text-[13px] bg-paper-card">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3"
          >
            <span
              className="shrink-0 w-12 text-[10px] tracking-widest"
              style={{ color: m.role === "user" ? "#5a5046" : active.accent }}
            >
              {m.role === "user" ? "USER >" : "NEXUS >"}
            </span>
            <p className="text-ink whitespace-pre-wrap leading-relaxed">{m.content}</p>
          </motion.div>
        ))}
        {busy && (
          <div className="flex gap-3">
            <span className="shrink-0 w-12 text-[10px] tracking-widest" style={{ color: active.accent }}>
              NEXUS &gt;
            </span>
            <span className="text-ink-soft cursor-blink">analysing</span>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="px-5 pb-3 pt-3 flex flex-wrap gap-2 bg-paper-card">
        {suggestions.map((s, i) => (
          <button
            key={i}
            data-testid={`chat-suggestion-${i}`}
            onClick={() => setInput(s)}
            className="text-[11px] font-mono-tight tracking-wide text-ink-soft border border-ink/15 px-2.5 py-1.5 hover:text-ink hover:border-ink/40 transition-colors bg-paper"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={send} className="flex items-stretch border-t border-ink/10 bg-paper-soft">
        <span
          className="grid place-items-center px-4 font-mono-tight text-xs tracking-widest"
          style={{ color: active.accent }}
        >
          ▸
        </span>
        <input
          data-testid="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="DESCRIBE YOUR BUSINESS CHALLENGE…"
          className="flex-1 bg-transparent outline-none font-mono-tight text-sm text-ink placeholder:text-ink-mute py-3 tracking-wide"
        />
        <button
          data-testid="chat-send"
          type="submit"
          disabled={busy}
          className="px-5 font-mono-tight text-[11px] tracking-widest disabled:opacity-40"
          style={{ color: "#fbf6ec", backgroundColor: active.accent }}
        >
          SEND →
        </button>
      </form>
    </div>
  );
}
