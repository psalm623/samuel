"use client";
import { useState } from "react";
import { contact } from "./data";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", type: "Web app", budget: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });

  const body = `Hi Samuel,\n\n${f.message}\n\nProject type: ${f.type}\nBudget: ${f.budget || "Not sure yet"}\n\n${f.name}\n${f.email}`;
  const subject = `Project enquiry: ${f.type}${f.name ? ` from ${f.name}` : ""}`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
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
        <button className="btn primary" type="submit">Send enquiry</button>
        <a className="btn ghost" href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
    </form>
  );
}
