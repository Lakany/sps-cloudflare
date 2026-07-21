"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";

const stats = [
  { value: 20, suffix: "+", label: "Years of Excellence" },
  { value: 200, suffix: "+", label: "Team Members" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 1000, suffix: "+", label: "Happy Clients" },
];

const services = [
  {
    title: "Racking & Storage",
    desc: "Heavy-duty racking systems, pallet racking, mezzanine floors, and custom storage solutions designed for maximum space efficiency.",
    gradient: "from-blue-600 to-blue-800",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Material Handling",
    desc: "Complete material handling solutions including conveyors, lift tables, and automated systems for streamlined warehouse operations.",
    gradient: "from-emerald-600 to-emerald-800",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    title: "Forklift Trucks",
    desc: "Authorized dealer for STILL forklifts — electric, diesel, and LPG models from 1.5 to 16 tons with full after-sales service.",
    gradient: "from-[#d4890a] to-[#a06800]",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    title: "Industrial Doors",
    desc: "High-speed roller doors, sectional overhead doors, fire-rated doors, and loading dock equipment for commercial and industrial facilities.",
    gradient: "from-purple-600 to-purple-800",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
];

const clients = [
  "Aqaba Container Terminal",
  "STILL GmbH",
  "Royal Jordanian Airlines",
  "Jordan Free Zones",
  "Oasis 500",
  "Aqaba Development Corporation",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-[#0c1f3f]">
        {/* Animated grid background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 hero-grid opacity-30" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-[#d4890a]/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] bg-blue-500/5 rounded-full blur-[100px]" />
        </div>

        {/* Floating orbs - hidden on mobile for performance */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-[#f0a500]/30 rounded-full animate-float hidden sm:block" />
        <div className="absolute top-40 right-20 w-2 h-2 bg-blue-400/30 rounded-full animate-float delay-200 hidden sm:block" />
        <div className="absolute bottom-40 left-1/4 w-4 h-4 bg-[#f0a500]/20 rounded-full animate-float delay-400 hidden sm:block" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="max-w-4xl">
            <div className="animate-fade-up opacity-0">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 sm:mb-8">
                <div className="w-2 h-2 bg-[#f0a500] rounded-full animate-pulse" />
                <span className="text-white/60 text-sm font-medium">Established 2004 — Jordan</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight mb-6 sm:mb-8 animate-fade-up opacity-0 delay-100">
              Warehousing
              <br />
              <span className="text-gradient">Solutions</span> &amp;
              <br />
              Advanced Storage
            </h1>

            <p className="text-base md:text-lg text-white/50 max-w-2xl mb-8 sm:mb-10 leading-relaxed animate-fade-up opacity-0 delay-200">
              Jordan&apos;s premier provider of racking systems, material handling equipment,
              forklift trucks, and industrial doors. From design to installation and beyond.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up opacity-0 delay-300">
              <Link
                href="/services"
                className="group relative px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#f0a500] to-[#d4890a] rounded-xl font-bold text-white shadow-2xl shadow-[#d4890a]/30 hover:shadow-[#d4890a]/50 transition-all duration-300 hover:scale-105 text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Explore Services
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              <Link
                href="/contact"
                className="px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-white/15 hover:border-white/30 rounded-xl font-bold text-white/70 hover:text-white transition-all duration-300 text-center hover:bg-white/5"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Scroll indicator - hidden on mobile */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hidden sm:flex">
            <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
            <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1.5">
              <div className="w-1 h-2 bg-white/40 rounded-full scroll-indicator" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats - fixed overlap on mobile */}
      <section className="relative z-10 -mt-12 sm:-mt-16 px-4 sm:px-0">
        <div className="max-w-6xl mx-auto">
          <div className="glass-dark rounded-2xl p-4 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 shadow-2xl shadow-black/20">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1">
                  <CountUp target={stat.value} />
                  <span className="text-[#f0a500]">{stat.suffix}</span>
                </div>
                <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4890a]/3 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">Who We Are</span>
                <h2 className="text-4xl md:text-5xl font-black text-[#0c1f3f] mb-6 leading-tight">
                  Trusted Partner for
                  <br />
                  <span className="text-gradient">Industrial Excellence</span>
                </h2>
                <p className="text-gray-500 leading-relaxed mb-5 text-lg">
                  Space Saver International was established in 2004 with a vision for the future of industrial
                  and commercial projects. We became one of the main solutions providers for racking,
                  advanced storage, material handling, forklift trucks, and industrial doors.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8">
                  Operating from Marka, Amman, we serve clients across Jordan and neighboring countries
                  with unchallenged dedication to quality, competitive pricing, and comprehensive after-sales service.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#0c1f3f] hover:bg-[#1a3a6b] text-white rounded-xl font-semibold transition-all duration-300 group"
                >
                  Our Full Story
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#d4890a]/10 to-blue-500/10 rounded-3xl blur-2xl" />
                <div className="relative bg-gradient-to-br from-[#0c1f3f] to-[#1a3a6b] rounded-2xl p-8 text-white shadow-2xl">
                  <div className="space-y-6">
                    {[
                      { title: "Quality Guaranteed", desc: "Premium products from world-class manufacturers" },
                      { title: "Full Service", desc: "Design, supply, installation, and maintenance" },
                      { title: "Regional Coverage", desc: "Serving Jordan and the entire Middle East" },
                      { title: "After-Sales Support", desc: "Comprehensive maintenance and spare parts" },
                    ].map((item, i) => (
                      <div key={item.title} className="flex items-start gap-4 group">
                        <div className="bg-[#d4890a] rounded-xl p-2.5 shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-[#d4890a]/30">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-bold text-sm mb-0.5">{item.title}</h3>
                          <p className="text-xs text-white/50">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#d4890a]/5 rounded-full blur-[80px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12 sm:mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">What We Do</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0c1f3f]">Our Services</h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="group relative bg-white rounded-2xl p-5 sm:p-7 border border-gray-100 card-hover cursor-pointer overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${s.gradient} rounded-2xl flex items-center justify-center text-white mb-4 sm:mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {s.icon}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-[#0c1f3f] mb-2 sm:mb-3">{s.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4 sm:mb-5">{s.desc}</p>
                    <div className="flex items-center gap-2 text-[#d4890a] font-semibold text-sm group-hover:gap-3 transition-all">
                      Learn More
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Marquee */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
          <ScrollReveal>
            <p className="text-center text-sm text-gray-400 uppercase tracking-widest font-medium">Trusted by Industry Leaders</p>
          </ScrollReveal>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="flex gap-8 sm:gap-16 items-center marquee whitespace-nowrap">
            {[...clients, ...clients].map((client, i) => (
              <span key={i} className="text-lg sm:text-xl font-bold text-gray-200 hover:text-[#d4890a] transition-colors cursor-default">
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 sm:py-24 bg-[#0c1f3f]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 hero-grid opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] bg-[#d4890a]/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
              Ready to <span className="text-gradient">Optimize</span> Your Warehouse?
            </h2>
            <p className="text-white/40 text-base md:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto">
              Get in touch with our team for a free consultation and customized warehousing solution
              tailored to your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 sm:px-10 py-3.5 sm:py-4 bg-gradient-to-r from-[#f0a500] to-[#d4890a] hover:from-[#d4890a] hover:to-[#f0a500] text-white rounded-xl font-bold text-base sm:text-lg shadow-2xl shadow-[#d4890a]/30 hover:shadow-[#d4890a]/50 transition-all duration-300 hover:scale-105"
              >
                Request a Free Quote
              </Link>
              <Link
                href="/services"
                className="px-8 sm:px-10 py-3.5 sm:py-4 border-2 border-white/15 hover:border-white/30 text-white/70 hover:text-white rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:bg-white/5"
              >
                View Services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
