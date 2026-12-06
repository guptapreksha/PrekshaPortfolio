"use client";
import { useState } from "react";
import { Send } from "lucide-react";

// No backend needed: on submit this opens the visitor's email app with the
// message already filled in, addressed to `to`.
export default function ContactForm({ to }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" onSubmit={submit}>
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
      <button type="submit" className="contact-send">Send Message <Send size={17} /></button>
    </form>
  );
}
