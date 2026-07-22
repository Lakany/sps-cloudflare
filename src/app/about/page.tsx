"use client";

import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a0f1c] overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">About Us</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              Space Saver <span className="text-gradient">International</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl">Established in 2004, we are one of the leading solution providers in Jordan and the Middle East.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal>
              <div>
                <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Our Story</span>
                <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c] leading-tight mb-8">
                  We Exclusively Specialize in{" "}
                  <span className="text-gradient">Providing Space</span>
                </h2>
                <div className="space-y-5 text-gray-500 leading-relaxed">
                  <p>
                    <strong className="text-[#0a0f1c]">SPACE SAVER INTL was established in 2004</strong> with modern ideas and up to date standards, having vision for the future of industrial and commercial projects with unchanged dedication in Jordan and countries, as we became one of the main solutions providers for racking and advanced storage solutions, material handling equipment, forklift trucks, all types of industrial doors and loading technology equipment.
                  </p>
                  <p>
                    We are one of the leading solution providers of swing and advanced racking solutions. SPACE SAVER INTL is moving toward a high stage in this field, as we were able to get all the projects done with the highest quality of performance.
                  </p>
                  <p>
                    Our purpose is to provide the market with the latest technology as we are always aware of customers and project new requirements supporting our products using up-to-date tools and technologies.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-5">
                {[
                  { title: "Our Mission", desc: "To become one of the best solution providers for handling materials, advanced storage technology, all types of industrial doors and loading technology equipment which will improve your work procedure and give more secure, less cost, high quality products for your industrial and commercial projects.", color: "from-[#d4890a] to-[#a06800]" },
                  { title: "Core Business", desc: "We don't provide products only, we also study the construction and plans to provide useful solutions for storage systems, warehouses, forklift trucks, and all types of industrial doors and loading technology equipment. With us, clients can reach the maximum possible extent of their expectation by optimizing space with safe and modern products.", color: "from-blue-600 to-blue-800" },
                  { title: "After-Sales Service", desc: "We also provide the best support and after-sales service for our customers. Warehousing is our business core, we also supply various door solutions for commercial buildings and industrial projects. We also help recommend the perfect solution for the right application for consultancies and contractors.", color: "from-emerald-600 to-emerald-800" },
                ].map((item) => (
                  <div key={item.title} className="relative group">
                    <div className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                      <div className={`w-1 h-12 bg-gradient-to-b ${item.color} rounded-full absolute left-0 top-0`} />
                      <h3 className="font-bold text-lg text-[#0a0f1c] mb-2 pl-4">{item.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed pl-4">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#0a0f1c] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4890a]/10 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: 20, suffix: "+", label: "Years in Business" },
              { value: 200, suffix: "+", label: "Team Members" },
              { value: 500, suffix: "+", label: "Projects Completed" },
              { value: 1000, suffix: "+", label: "Happy Clients" },
            ].map((stat) => (
              <div key={stat.label} className="text-center glass rounded-xl p-6">
                <div className="text-4xl font-black text-white mb-1">
                  <CountUp target={stat.value} />
                  <span className="text-gradient">{stat.suffix}</span>
                </div>
                <div className="text-xs text-white/30 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#d4890a]/5 rounded-full blur-[80px]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Our Journey</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c]">Milestones</h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[#d4890a] to-blue-600 hidden md:block" />
            {[
              { year: "2004", title: "Founded", desc: "SPACE SAVER INTL established in Amman, Jordan with a vision for industrial excellence." },
              { year: "2010", title: "STILL Partnership", desc: "Became authorized dealer for STILL forklifts, expanding our material handling capabilities." },
              { year: "2015", title: "HAULOTTE Partnership", desc: "Added HAULOTTE access platforms to our product portfolio, covering aerial work solutions." },
              { year: "2020", title: "Regional Expansion", desc: "Expanded operations across Jordan and neighboring countries with 200+ team members." },
              { year: "2024", title: "EIKTO Lithium", desc: "Partnered with EIKTO for lithium ion battery solutions, leading the energy transition." },
            ].map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.1}>
                <div className={`relative flex items-center gap-8 mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="hidden md:block w-1/2" />
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-[#d4890a] rounded-full border-4 border-white shadow-lg z-10 hidden md:block" />
                  <div className="w-full md:w-1/2">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                      <span className="text-gradient font-black text-2xl">{item.year}</span>
                      <h3 className="font-bold text-lg text-[#0a0f1c] mt-1">{item.title}</h3>
                      <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
