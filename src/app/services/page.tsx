"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";

const services = [
  {
    id: "racking",
    title: "Storage Solutions",
    subtitle: "Maximum Space Utilization",
    desc: "We are one of the leading solution providers of racking and advanced storage solutions. Our comprehensive range includes everything from shuttle racking to mezzanine systems, designed to maximize your warehouse space.",
    features: [
      "Shuttle Racking",
      "Conventional Pallet Racking",
      "Drive-in Racking",
      "Pallet Live Storage",
      "Long Span Shelving",
      "Light Shelving",
      "Mezzanine Racking System",
    ],
    gradient: "from-blue-600 to-indigo-700",
    bgGlow: "from-blue-500/10",
    image: "/shuttle-racking.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    id: "forklifts",
    title: "STILL Forklift Trucks",
    subtitle: "Simply Efficient",
    desc: "STILL provides the right truck for every situation. Whether they are high lift pallet trucks, warehousing trucks or order pickers with electric, diesel or LP gas drives — they are all highly optimized in strength, precision, ergonomics, safety and environmental responsibility.",
    features: [
      "Electric Forklift Trucks",
      "Diesel and LP Gas Forklift Trucks",
      "Reach Trucks",
      "Platform Trucks and Tractors",
      "High Lift Pallet Trucks",
      "Double Stacker Trucks",
      "Low Lift Pallet Trucks",
      "Order Pickers",
      "Order Picking Stacker Trucks",
      "Tugger Trains",
      "Hand Pallet Trucks",
      "Explosion Protection",
    ],
    gradient: "from-[#d4890a] to-[#a06800]",
    bgGlow: "from-[#d4890a]/10",
    image: "/forklift1.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    id: "doors",
    title: "Door Solutions",
    subtitle: "Smart Solutions for Every Facility",
    desc: "Don't limit yourself to traditional doors and the standard sizes. We provide smart solutions for industrial facilities, commercial buildings, and residential projects with various track applications.",
    features: [
      "Industrial Doors",
      "Hinged Doors",
      "Loading Technology",
      "Garage Doors",
      "Air Curtains",
      "Automatic Door Systems",
    ],
    gradient: "from-purple-600 to-violet-700",
    bgGlow: "from-purple-500/10",
    image: "/industrial-door.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
  {
    id: "handling",
    title: "HAULOTTE Access Platforms",
    subtitle: "Reach New Heights",
    desc: "HAULOTTE access platforms and lifters for safe and efficient work at height. From scissor lifts to boom lifts, we provide the right equipment for every application.",
    features: [
      "Scissor Lifts",
      "Boom Lifts",
      "Vertical Mast Lifts",
      "Personnel Lifts",
      "Lithium Ion Batteries",
      "Custom Solutions",
    ],
    gradient: "from-emerald-600 to-teal-700",
    bgGlow: "from-emerald-500/10",
    image: "/warehouse-interior.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    id: "pallets",
    title: "Pallets & Packaging",
    subtitle: "Tight and Safe",
    desc: "Complete range of plastic pallets and packaging solutions for warehousing and logistics. Hygienic, durable, and designed for long life.",
    features: [
      "Plastic Pallets",
      "Packaging Solutions",
      "Custom Sizes Available",
      "Hygienic Materials",
      "Long Life Duration",
      "Recyclable Products",
    ],
    gradient: "from-rose-600 to-pink-700",
    bgGlow: "from-rose-500/10",
    image: "/pallets.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

const process = [
  { step: "01", title: "Consultation", desc: "We assess your facility, understand your needs, and identify the best solutions." },
  { step: "02", title: "Design", desc: "Our engineers create detailed 3D layouts and technical specifications." },
  { step: "03", title: "Supply", desc: "We source and deliver premium equipment from world-class manufacturers." },
  { step: "04", title: "Installation", desc: "Our certified team installs everything to the highest safety standards." },
  { step: "05", title: "After-Sales", desc: "Ongoing maintenance, spare parts, and technical support for the long term." },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#0c1f3f] py-32 overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4890a]/10 rounded-full blur-[120px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up opacity-0">
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">What We Offer</span>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Our Services</h1>
            <p className="text-white/40 text-lg max-w-2xl">
              Complete warehousing solutions from design and supply to installation and after-sales service.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {services.map((s, i) => (
            <div key={s.id} id={s.id} className="scroll-mt-20">
              <ScrollReveal>
                <div className={`grid lg:grid-cols-2 gap-14 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className={`w-16 h-16 bg-gradient-to-br ${s.gradient} rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl`}>
                      {s.icon}
                    </div>
                    <span className="text-[#d4890a] text-sm font-bold uppercase tracking-wider">{s.subtitle}</span>
                    <h2 className="text-3xl md:text-4xl font-black text-[#0c1f3f] mt-2 mb-5">{s.title}</h2>
                    <p className="text-gray-500 leading-relaxed mb-6">{s.desc}</p>
                    <ul className="grid grid-cols-2 gap-2.5">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600">
                          <div className="w-5 h-5 bg-[#d4890a]/10 rounded-full flex items-center justify-center shrink-0">
                            <svg className="w-3 h-3 text-[#d4890a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="relative">
                      <div className={`absolute -inset-4 bg-gradient-to-br ${s.bgGlow} to-transparent rounded-3xl blur-2xl`} />
                      {s.image ? (
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] md:h-[400px] border-4 border-white">
                          <img
                            src={s.image}
                            alt={s.title}
                            className="w-full h-full object-cover object-center"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8">
                            <p className="text-white/80 text-sm font-medium">{s.features.length}+ Solutions Available</p>
                          </div>
                        </div>
                      ) : (
                        <div className={`relative bg-gradient-to-br ${s.gradient} rounded-3xl aspect-[4/3] flex items-center justify-center shadow-2xl overflow-hidden`}>
                          <div className="absolute inset-0 hero-grid opacity-10" />
                          <div className="relative text-white/30">{s.icon}</div>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-8">
                            <p className="text-white/80 text-sm font-medium">{s.features.length}+ Solutions Available</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#d4890a]/5 rounded-full blur-[80px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-widest mb-4">How We Work</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0c1f3f]">Our Process</h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-5 gap-6">
            {process.map((p, i) => (
              <ScrollReveal key={p.step} delay={i * 0.1}>
                <div className="relative bg-white rounded-2xl p-6 border border-gray-100 text-center group hover:border-[#d4890a]/30 transition-all duration-300 h-full">
                  {i < process.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-[#d4890a]/30" />
                  )}
                  <div className="text-4xl font-black text-[#d4890a]/20 mb-3 group-hover:text-[#d4890a]/40 transition-colors">{p.step}</div>
                  <h3 className="font-bold text-[#0c1f3f] mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-[#0c1f3f] overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4890a]/10 rounded-full blur-[120px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Need a <span className="text-gradient">Custom</span> Solution?
            </h2>
            <p className="text-white/40 text-lg mb-10 max-w-2xl mx-auto">
              Our engineering team designs tailored warehousing solutions to fit your specific requirements.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-gradient-to-r from-[#f0a500] to-[#d4890a] hover:from-[#d4890a] hover:to-[#f0a500] text-white rounded-xl font-bold text-lg shadow-2xl shadow-[#d4890a]/30 hover:shadow-[#d4890a]/50 transition-all duration-300 hover:scale-105"
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
