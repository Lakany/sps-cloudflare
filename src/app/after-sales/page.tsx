"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  { title: "Maintenance", desc: "Our goal is to ensure optimal reliability and performance through servicing intervals, service agreements and safety checks tailored to your specific needs. We prevent repairs before they arise. Costs can be planned, and you are free to focus on your core business.", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z", color: "from-[#d4890a] to-[#a06800]" },
  { title: "Quick Response", desc: "SPS has 6 maintenance teams ready to respond to any service as soon as possible. Our staff are well trained and equipped with the latest equipment and tools to fix any problem you may encounter.", icon: "M13 10V3L4 14h7v7l9-11h-7z", color: "from-blue-600 to-blue-800" },
  { title: "Spare Parts", desc: "Because our priority is to serve you with no time, we have our own spare parts warehouse. If the spare part is not in our stock, it can be obtained in a short time.", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4", color: "from-emerald-600 to-emerald-800" },
  { title: "Battery Services", desc: "SPS has the latest equipment for battery inspection and diagnosis. We provide full repairs for lead acid batteries and regeneration for dead battery cells to extend battery life and improve functionality.", icon: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16", color: "from-rose-600 to-rose-800" },
];

export default function AfterSales() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a0f1c] overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">After Sales</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              After Sales <span className="text-gradient">Services</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl">We apply the whole of our knowledge and concentrated expertise to tailor-made partnership concepts, because we know the importance of a good partnership.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-8 h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-6 shadow-xl`}>
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                    </svg>
                  </div>
                  <h3 className="font-bold text-xl text-[#0a0f1c] mb-3">{s.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0a0f1c] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Need Service Support?</h2>
            <p className="text-white/40 mb-8">Contact our after-sales team for maintenance, spare parts, or battery services.</p>
            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]">
              Contact Service Team
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
