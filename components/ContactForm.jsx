"use client";
import { useEffect, useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

// Messages are sent through Web3Forms (https://web3forms.com) straight to your inbox.
// The access key is safe to be public: it can only send to the email it was created for
// (prekshag1510@gmail.com). NEXT_PUBLIC_WEB3FORMS_KEY, if set, overrides it.
// Without a key, the form falls back to opening the visitor's email app.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "059e6d3e-0a5e-4f39-a33a-5b570a66eab9";
const empty = { name: "", email: "", message: "" };

export default function ContactForm({ to }) {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null); // { type: "success" | "error", text }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const submit = async (e) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${form.name}`;

    if (!ACCESS_KEY) {
      const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: "Portfolio contact form",
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: e.target.botcheck.checked,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setForm(empty);
      setToast({ type: "success", text: "Message sent successfully! I'll get back to you soon." });
    } catch {
      setToast({ type: "error", text: `Couldn't send your message. Please try again or email ${to}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <form className="contact-form" onSubmit={submit}>
        {/* Honeypot: hidden from people, bots tick it and get filtered out */}
        <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" autoComplete="name" required value={form.name} onChange={set("name")} />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="your@email.com" autoComplete="email" required value={form.email} onChange={set("email")} />
        </label>
        <label>
          <span>Message</span>
          <textarea name="message" rows={5} placeholder="Tell me about your project..." required value={form.message} onChange={set("message")} />
        </label>
        <button type="submit" className="contact-send" disabled={sending}>
          {sending ? <>Sending… <Loader2 size={17} className="spin" /></> : <>Send Message <Send size={17} /></>}
        </button>
      </form>
      {toast && (
        <div className={`toast ${toast.type}`} role="status" aria-live="polite">
          {toast.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{toast.text}</span>
        </div>
      )}
    </>
  );
}
