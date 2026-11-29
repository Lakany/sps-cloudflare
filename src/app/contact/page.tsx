"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xjkyqkgg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  };

  const input = "w-full border-0 border-b border-[#14181f]/20 bg-transparent px-0 py-3 text-sm text-[#14181f] outline-none transition-colors placeholder:text-[#14181f]/35 focus:border-[#c97610]";

  return (
    <>
      {/* HERO */}
      <section className="relative flex items-end overflow-hidden bg-[#080c14] pb-16 pt-40">
        <img src="/industrial-door.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e08a1e]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">Marka, Amman · Jordan</span>
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,10vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-[#f4f1ea]">
            Get in <span className="text-[#e08a1e]">touch.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
            Give us a call or send a message. We respond within 24 hours on business days.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <ScrollReveal className="lg:col-span-5">
            <div className="mb-8 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">01</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Contact information</span>
            </div>
            <div className="space-y-px border border-[#14181f]/12 bg-[#14181f]/12">
              {[
                { n: "01", t: "Visit", lines: ["3 Tudmor St. Marka Ash Shamaliyya", "P.O. Box 1510, Amman 11947, Jordan"] },
                { n: "02", t: "Call", lines: ["Tel: +962 6 4899 800", "Mob: +962 79 825 0071", "Fax: +962 6 4899 801"] },
                { n: "03", t: "Online", lines: ["info@sps-intl.com", "www.sps-intl.com"] },
                { n: "04", t: "Hours", lines: ["Sat – Thu: 9:00 AM – 5:00 PM", "Friday: Closed"] },
              ].map((item) => (
                <div key={item.n} className="bg-[#f2efe8] p-5">
                  <span className="font-mono text-[10px] text-[#c97610]">{item.n}</span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold uppercase tracking-wide">{item.t}</h3>
                  {item.lines.map((l) => <p key={l} className="mt-1 text-sm text-[#14181f]/55">{l}</p>)}
                </div>
              ))}
            </div>
            <div className="mt-6 h-56 border border-[#14181f]/15 grayscale">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.8!2d35.95!3d31.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAmman!5e0!3m2!1sen!2sjo" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Amman, Jordan" />
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-7" delay={0.1}>
            <div className="mb-8 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">02</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Send a message</span>
            </div>
            {status === "sent" ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center border border-[#14181f]/15 bg-[#f2efe8] p-10 text-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c97610]">Message received</span>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-bold uppercase tracking-tight">Thank you.</h2>
                <p className="mt-3 text-sm text-[#14181f]/55">We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                <div><label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">Your name</label><input type="text" placeholder="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} /></div>
                <div><label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">Email address</label><input type="email" placeholder="you@company.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} /></div>
                <div><label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">Phone</label><input type="tel" placeholder="+962" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={input} /></div>
                <div><label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">Subject</label><select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={input}>
                  <option value="">Select a subject</option>
                  <option>Storage Solutions</option><option>STILL Forklifts</option><option>Door Solutions</option>
                  <option>HAULOTTE Platforms</option><option>Lithium Batteries</option><option>Pallets &amp; Packaging</option>
                  <option>After Sales Service</option><option>General Inquiry</option>
                </select></div>
                <div className="sm:col-span-2 mt-4"><label className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">Message</label><textarea rows={4} placeholder="Tell us about your project" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${input} resize-none`} /></div>
                <div className="sm:col-span-2 mt-6 flex items-center justify-between gap-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">{status === "error" ? "Something went wrong — please try again." : "We reply within one business day."}</span>
                  <button type="submit" disabled={status === "sending"} className="group inline-flex shrink-0 items-center gap-6 bg-[#c97610] px-8 py-4 font-semibold text-[#f4f1ea] transition-colors hover:bg-[#e08a1e] disabled:opacity-60">
                    {status === "sending" ? "Sending…" : "Send message"}
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" /></svg>
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
