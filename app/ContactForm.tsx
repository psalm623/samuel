"use client";
import { useState } from "react";
import { contact } from "./data";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", type: "Web app", budget: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  const body = `Hi Samuel,\n\n${f.message}\n\nProject type: ${f.type}\nBudget: ${f.budget || "Not sure yet"}\n\n${f.name}\n${f.email}`;
  const subject = `Project enquiry: ${f.type}${f.name ? ` from ${f.name}` : ""}`;

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // FormSubmit can take 30s+ to reply, so confirm to the visitor right away and let
    // delivery finish in the background (keepalive survives closing the page).
    const req = fetch(`https://formsubmit.co/ajax/685f67062bc475c4a25222637f8808ba`, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: f.name, email: f.email, "Project type": f.type, Budget: f.budget || "Not sure yet", message: f.message,
        _subject: subject, _replyto: f.email, _template: "table", _captcha: "false",
      }),
    });
    // Only a network failure (offline, blocked) within the first moment is shown as an error.
    const quickFail = await Promise.race([
      req.then(() => false, () => true),
      new Promise<boolean>(r => setTimeout(() => r(false), 1200)),
    ]);
    if (quickFail) return setStatus("error");
    setStatus("sent");
    setF({ name: "", email: "", type: "Web app", budget: "", message: "" });
    req.then(r => r.json()).then(d => { if (String(d.success) !== "true") setStatus("error"); }).catch(() => {});
  }
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const wa = `${contact.whatsapp}?text=${encodeURIComponent(`Hi Samuel, I'd like to talk about a ${f.type.toLowerCase()} project. ${f.message}`)}`;

  return (
    <form className="form" onSubmit={submit}>
      <div className="row">
        <label>Your name<input required value={f.name} onChange={set("name")} placeholder="Ada Obi" /></label>
        <label>Email<input required type="email" value={f.email} onChange={set("email")} placeholder="you@company.com" /></label>
      </div>
      <div className="row">
        <label>What do you need?
          <select value={f.type} onChange={set("type")}>
            {["Web app", "Mobile app", "UI/UX design", "School / institutional system", "UX audit", "Business website", "Something else"].map(o => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label>Budget (optional)<input value={f.budget} onChange={set("budget")} placeholder="e.g. ₦500k or $2,000" /></label>
      </div>
      <label>Tell me about the project<textarea required rows={5} value={f.message} onChange={set("message")} placeholder="What are you building, who is it for, and when do you need it?" /></label>
      <div className="actions">
        <button className="btn primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
        <a className="btn ghost" href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
      {status === "sent" && <p className="note ok">✓ Thanks! Your enquiry has been sent. I&apos;ll get back to you within 24 hours.</p>}
      {status === "error" && <p className="note err">Sorry, that didn&apos;t go through. Please <a href={mailto}>email me directly</a> or use WhatsApp.</p>}
    </form>
  );
}
