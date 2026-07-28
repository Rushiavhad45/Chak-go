"use client";

import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { postJSON } from "@/lib/api";
import { EMAIL, waLink } from "@/lib/data";

const TOPICS = ["An order", "Bulk / corporate gifting", "An ingredient question", "Wholesale / stocking", "Just saying hi"];

export default function ContactForm() {
  const { sfx } = useTheme();
  const [form, setForm] = useState({ name: "", phone: "", email: "", topic: TOPICS[0], message: "" });
  const [status, setStatus] = useState<{ kind: "ok" | "err"; node: React.ReactNode } | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit() {
    if (!form.name.trim() || !form.message.trim()) {
      setStatus({ kind: "err", node: "Add your name and a message so we can reply." });
      return;
    }
    setBusy(true);
    try {
      await postJSON("/api/contact", { ...form, source: "next" });
      setStatus({ kind: "ok", node: `Got it, thank you. We reply from ${EMAIL} usually within a day.` });
      setForm({ name: "", phone: "", email: "", topic: TOPICS[0], message: "" });
    } catch {
      const msg = `Hi Chak & Go! I'm ${form.name} (${form.topic}).\n${form.message}`;
      setStatus({
        kind: "ok",
        node: (
          <>
            Message ready. Finish sending it here:{" "}
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 700 }}>WhatsApp</a>{" "}
            or{" "}
            <a href={`mailto:${EMAIL}?subject=Chak%20%26%20Go%20enquiry&body=${encodeURIComponent(form.message)}`} style={{ color: "var(--accent)", fontWeight: 700 }}>email</a>.
          </>
        ),
      });
    }
    sfx("ok");
    setBusy(false);
  }

  return (
    <div className="form reveal d2">
      <div className="form__row">
        <div className="field"><label htmlFor="cName">Your name</label>
          <input id="cName" type="text" autoComplete="name" placeholder="John Doe" value={form.name} onChange={set("name")} /></div>
        <div className="field"><label htmlFor="cPhone">Phone (optional)</label>
          <input id="cPhone" type="tel" autoComplete="tel" placeholder="+91 …" value={form.phone} onChange={set("phone")} /></div>
      </div>
      <div className="form__row">
        <div className="field"><label htmlFor="cEmail">Email</label>
          <input id="cEmail" type="email" autoComplete="email" placeholder="you@email.com" value={form.email} onChange={set("email")} /></div>
        <div className="field"><label htmlFor="cTopic">This is about</label>
          <select id="cTopic" value={form.topic} onChange={set("topic")}>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select></div>
      </div>
      <div className="field"><label htmlFor="cMsg">Message</label>
        <textarea id="cMsg" placeholder="Tell us what you need: quantity, city, or anything else." value={form.message} onChange={set("message")} /></div>
      <button className="btn btn-primary btn-lg" type="button" style={{ width: "100%" }} disabled={busy} onClick={submit}>
        {busy ? "Sending…" : "Send message"}
      </button>
      {status && <div className={`form-status show ${status.kind}`}>{status.node}</div>}
      <p style={{ marginTop: "1rem", fontSize: ".82rem", color: "var(--muted)", textAlign: "center" }}>
        We reply from {EMAIL}, usually within a day.
      </p>
    </div>
  );
}
