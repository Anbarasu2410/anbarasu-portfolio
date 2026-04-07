import React, { useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

const LINKS = (profile) => [
  { icon: "✉️", type: "Email", val: profile.email, href: `mailto:${profile.email}` },
  { icon: "📞", type: "Phone", val: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: "🐙", type: "GitHub", val: "Anbarasu2410", href: profile.github },
  { icon: "💼", type: "LinkedIn", val: "anbarasu24", href: profile.linkedin },
];

const Contact = ({ profile }) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await axios.post(`${API_BASE}/api/contact`, form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-bg-alt">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let's Work Together</h2>
        <p className="text-muted mb-10">Open to full-time roles, freelance projects, and AI collaboration.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {LINKS(profile).map((c, i) => (
              <a key={i} href={c.href} target="_blank" rel="noopener"
                className="card flex flex-col gap-1 group">
                <span className="text-2xl mb-1">{c.icon}</span>
                <span className="text-[0.7rem] font-semibold text-dim uppercase tracking-widest">{c.type}</span>
                <span className="text-sm text-accent-2 break-all group-hover:text-accent transition-colors">{c.val}</span>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="card flex flex-col gap-4">
            <h3 className="font-semibold text-base mb-2">Send a Message</h3>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted">Name</label>
              <input
                name="name" value={form.name} onChange={handleChange} required
                placeholder="Your name"
                className="bg-bg border border-border rounded-lg px-4 py-2.5 text-sm text-[#e2e2f0] placeholder-dim focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted">Email</label>
              <input
                name="email" type="email" value={form.email} onChange={handleChange} required
                placeholder="your@email.com"
                className="bg-bg border border-border rounded-lg px-4 py-2.5 text-sm text-[#e2e2f0] placeholder-dim focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted">Message</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} required rows={4}
                placeholder="What's on your mind?"
                className="bg-bg border border-border rounded-lg px-4 py-2.5 text-sm text-[#e2e2f0] placeholder-dim focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center">
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && <p className="text-green-400 text-sm text-center">Message sent successfully!</p>}
            {status === "error" && <p className="text-red-400 text-sm text-center">Failed to send. Please try again.</p>}
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
