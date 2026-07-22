"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("https://formspree.io/f/xjkyqkgg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Error sending message. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#0c1f3f] py-32 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4890a]/10 rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up opacity-0">
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">Get in Touch</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Contact Us</h1>
            <p className="text-white/40 text-lg max-w-2xl">
              Ready to transform your warehouse? Let&apos;s discuss your project.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info Panel */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-2xl font-black text-[#0c1f3f] mb-6">Contact Information</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Reach out to us for inquiries, quotes, or technical support. Our team is ready to help
                  you find the perfect warehousing solution.
                </p>

                <div className="space-y-6 mb-10">
                  {[
                    {
                      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
                      icon2: "M15 11a3 3 0 11-6 0 3 3 0 016 0z",
                      title: "Visit Us",
                      lines: ["3 Tudmor St. Marka Ash Shamaliyya", "P.O. Box 1510 Amman 11947 Jordan"],
                    },
                    {
                      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                      title: "Call Us",
                      lines: ["Tel: +962 6 4899 800", "Mob: +962 79 825 0071", "Fax: +962 6 4899 801"],
                    },
                    {
                      icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
                      title: "Online",
                      lines: ["www.sps-intl.com", "info@sps-intl.com"],
                    },
                    {
                      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                      title: "Working Hours",
                      lines: ["Sat - Thu: 9:00 AM - 5:00 PM", "Friday: Closed"],
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4 group">
                      <div className="w-12 h-12 bg-[#0c1f3f] rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#d4890a] transition-colors duration-300 shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon2} />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0c1f3f] mb-1">{item.title}</h3>
                        {item.lines.map((line) => (
                          <p key={line} className="text-sm text-gray-500">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="pt-6 border-t border-gray-100">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 font-medium">Follow Us</p>
                  <div className="flex gap-3">
                    <a href="https://www.linkedin.com/company/sps-intl" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-[#d4890a] rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                    <a href="http://www.sps-intl.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 hover:bg-[#d4890a] rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={0.2}>
                {submitted ? (
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200 rounded-3xl p-12 text-center">
                    <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/30">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-black text-emerald-800 mb-3">Message Sent!</h3>
                    <p className="text-emerald-600 text-sm max-w-md mx-auto">
                      Thank you for contacting SPS International. Our team will review your inquiry
                      and get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100">
                    <h3 className="text-xl font-black text-[#0c1f3f] mb-6">Send Us a Message</h3>
                    <div className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-[#0c1f3f] mb-2">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/20 outline-none text-sm transition-all"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#0c1f3f] mb-2">Email *</label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/20 outline-none text-sm transition-all"
                            placeholder="you@company.com"
                          />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-[#0c1f3f] mb-2">Phone</label>
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/20 outline-none text-sm transition-all"
                            placeholder="+962 XX XXX XXXX"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#0c1f3f] mb-2">Company</label>
                          <input
                            type="text"
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/20 outline-none text-sm transition-all"
                            placeholder="Company name"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0c1f3f] mb-2">Subject *</label>
                        <select
                          required
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/20 outline-none text-sm transition-all appearance-none"
                        >
                          <option value="">Select a service</option>
                          <option value="racking">Racking & Storage Solutions</option>
                          <option value="handling">Material Handling Equipment</option>
                          <option value="forklifts">Forklift Trucks</option>
                          <option value="doors">Industrial Doors</option>
                          <option value="general">General Inquiry</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0c1f3f] mb-2">Message *</label>
                        <textarea
                          required
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/20 outline-none text-sm resize-none transition-all"
                          placeholder="Tell us about your project, facility size, and requirements..."
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={sending}
                        className="w-full px-8 py-4 bg-gradient-to-r from-[#f0a500] to-[#d4890a] hover:from-[#d4890a] hover:to-[#f0a500] text-white rounded-xl font-bold text-base shadow-xl shadow-[#d4890a]/25 hover:shadow-[#d4890a]/40 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {sending ? "Sending..." : "Send Message"}
                      </button>
                    </div>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="relative">
        <div className="bg-[#0c1f3f] py-8 text-center">
          <p className="text-white/40 text-sm font-medium uppercase tracking-wider">Our Location</p>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.5!2d35.95!3d31.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMarka%2C+Amman%2C+Jordan!5e0!3m2!1sen!2sjo!4v1"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="SPS International Location"
        />
      </section>
    </>
  );
}
