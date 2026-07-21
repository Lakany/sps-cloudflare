"use client";

import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";

const timeline = [
  { year: "2004", title: "Founded", desc: "SPS established in Marka, Amman with a vision for modern warehousing solutions.", icon: "M12 6v6m0 0v6m0-6h6m-6 0H6" },
  { year: "2008", title: "First Major Contract", desc: "Secured first large-scale warehouse racking project for a government facility.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { year: "2012", title: "Regional Expansion", desc: "Expanded operations to serve clients across Jordan and neighboring countries.", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" },
  { year: "2015", title: "STILL Partnership", desc: "Became authorized dealer for STILL forklift trucks, adding world-class material handling equipment.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { year: "2019", title: "1000th Project", desc: "Celebrated completing our 1000th warehousing project across the region.", icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
  { year: "2024", title: "20 Years Strong", desc: "Celebrated two decades of excellence with 200+ employees and 500+ completed projects.", icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" },
];

const values = [
  { title: "Quality First", desc: "We never compromise on quality. Every product and service meets the highest international standards.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { title: "Customer Focus", desc: "Our clients are at the heart of everything we do. Their success is our success.", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { title: "Innovation", desc: "Continuously adopting modern technologies and methods to deliver cutting-edge solutions.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
  { title: "Reliability", desc: "We deliver on time, every time. Our track record speaks for itself.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Integrity", desc: "Transparent business practices and honest relationships with all stakeholders.", icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" },
  { title: "Sustainability", desc: "Committed to environmentally responsible practices in all our operations.", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#0c1f3f] py-32 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4890a]/10 rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up opacity-0">
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">About Us</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Space Saver International</h1>
            <p className="text-white/40 text-lg max-w-2xl">
              Two decades of excellence in warehousing solutions and industrial equipment across the Middle East.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Values */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/3 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal>
              <div>
                <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">Our Story</span>
                <h2 className="text-4xl font-black text-[#0c1f3f] mb-6">From Vision to Regional Leader</h2>
                <p className="text-gray-500 leading-relaxed mb-5">
                  Space Saver International was established in 2004 in Marka, Amman, Jordan. From the beginning,
                  we had a vision for the future of industrial and commercial projects, combining modern ideas
                  with up-to-date standards.
                </p>
                <p className="text-gray-500 leading-relaxed mb-5">
                  Over the past two decades, we have grown from a small local supplier into one of the region&apos;s
                  leading solutions providers for warehousing and industrial equipment. Our commitment to quality,
                  innovation, and customer satisfaction has earned us the trust of major clients across Jordan and
                  neighboring countries.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Today, with over 200 employees and a comprehensive product range, SPS continues to set the
                  standard for warehousing solutions in the Middle East.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-5">
                {[
                  { title: "Our Mission", desc: "To provide innovative, high-quality warehousing and material handling solutions that maximize space efficiency and operational productivity for our clients.", color: "from-[#d4890a] to-[#a06800]" },
                  { title: "Our Vision", desc: "To be the leading provider of integrated warehousing solutions in the Middle East, recognized for quality, reliability, and customer-centric service.", color: "from-blue-600 to-blue-800" },
                  { title: "Our Promise", desc: "Quality, integrity, innovation, and customer satisfaction. We believe in building long-term relationships through consistent delivery and after-sales excellence.", color: "from-emerald-600 to-emerald-800" },
                ].map((item) => (
                  <div key={item.title} className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 blur transition-opacity duration-500 rounded-2xl" style={{backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`}} />
                    <div className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                      <div className={`w-1 h-12 bg-gradient-to-b ${item.color} rounded-full absolute left-0 top-0`} />
                      <h3 className="font-bold text-lg text-[#0c1f3f] mb-2 pl-4">{item.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed pl-4">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-20 bg-[#0c1f3f] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4890a]/10 rounded-full blur-[120px]" />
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
                  <span className="text-[#f0a500]">{stat.suffix}</span>
                </div>
                <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#d4890a]/5 rounded-full blur-[80px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">Our Journey</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0c1f3f]">Two Decades of Growth</h2>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.1}>
                <div className={`flex gap-8 items-start mb-8 ${i % 2 === 0 ? "" : "flex-row-reverse"}`}>
                  <div className="shrink-0 w-20 text-right">
                    <span className="text-sm font-black text-[#d4890a]">{item.year}</span>
                  </div>
                  <div className="relative flex-1">
                    <div className="absolute left-0 top-4 w-4 h-4 bg-[#0c1f3f] rounded-full -translate-x-[38px] border-4 border-[#f0a500] shadow-lg shadow-[#d4890a]/30" />
                    {i < timeline.length - 1 && (
                      <div className="absolute left-0 top-8 w-px h-full bg-gradient-to-b from-[#d4890a]/30 to-transparent -translate-x-[28px]" />
                    )}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-[#0c1f3f] rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                          </svg>
                        </div>
                        <h3 className="font-bold text-[#0c1f3f]">{item.title}</h3>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="shrink-0 w-20" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">Our Values</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0c1f3f]">What Drives Us</h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="group p-8 rounded-2xl border border-gray-100 hover:border-[#d4890a]/30 card-hover bg-white">
                  <div className="w-14 h-14 bg-[#0c1f3f] rounded-2xl flex items-center justify-center text-white mb-5 group-hover:bg-[#d4890a] transition-colors duration-300 shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={v.icon} />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg text-[#0c1f3f] mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
