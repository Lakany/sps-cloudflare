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
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, subject: form.subject, message: form.message }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a0f1c] overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Contact Us</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl">Give us a call or fill in the form and we will contact you within 24 hours on business days.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info Panel */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-2xl font-black text-[#0a0f1c] mb-6">Contact Information</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">Reach out for inquiries, quotes, or technical support. Our team is ready to help.</p>

                <div className="space-y-6 mb-10">
                  {[
                    { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", icon2: "M15 11a3 3 0 11-6 0 3 3 0 016 0z", title: "Visit Us", lines: ["3 Tudmor St. Marka Ash Shamaliyya", "P.O. Box 1510, Amman 11947, Jordan"] },
                    { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", title: "Call Us", lines: ["Tel: +962 6 4899 800", "Mob: +962 79 825 0071", "Fax: +962 6 4899 801"] },
                    { icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9", title: "Online", lines: ["www.sps-intl.com", "info@sps-intl.com"] },
                    { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", title: "Working Hours", lines: ["Sat - Thu: 9:00 AM - 5:00 PM", "Friday: Closed"] },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4 group">
                      <div className="w-12 h-12 bg-[#0a0f1c] rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#d4890a] transition-colors duration-300 shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                          {item.icon2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon2} />}
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0a0f1c] mb-1">{item.title}</h3>
                        {item.lines.map((line) => <p key={line} className="text-sm text-gray-400">{line}</p>)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map */}
                <div className="rounded-2xl overflow-hidden shadow-lg h-48">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.8!2d35.95!3d31.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAmman!5e0!3m2!1sen!2sjo" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" />
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={0.1}>
                <div className="bg-gray-50 rounded-2xl p-8 sm:p-10">
                  <h2 className="text-2xl font-black text-[#0a0f1c] mb-2">Send Us a Message</h2>
                  <p className="text-gray-400 text-sm mb-8">Fill out the form below and we will get back to you.</p>

                  {status === "sent" ? (
                    <div className="text-center py-16">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <h3 className="text-xl font-bold text-[#0a0f1c] mb-2">Message Sent!</h3>
                      <p className="text-gray-400">We will get back to you within 24 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/10 transition-all" />
                        <input type="email" placeholder="Email Address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/10 transition-all" />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/10 transition-all" />
                        <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/10 transition-all text-gray-500">
                          <option value="">Select Subject</option>
                          <option>Storage Solutions</option>
                          <option>STILL Forklifts</option>
                          <option>Door Solutions</option>
                          <option>HAULOTTE Platforms</option>
                          <option>Lithium Batteries</option>
                          <option>Pallets & Packaging</option>
                          <option>After Sales Service</option>
                          <option>General Inquiry</option>
                        </select>
                      </div>
                      <textarea rows={5} placeholder="Your Message" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#d4890a] focus:ring-2 focus:ring-[#d4890a]/10 transition-all resize-none" />
                      <button type="submit" disabled={status === "sending"} className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,137,10,0.3)] disabled:opacity-60">
                        {status === "sending" ? "Sending..." : "Send Message"}
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
