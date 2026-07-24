"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { useState } from "react";

const categories = [
  {
    id: "storage",
    title: "Storage Solutions",
    subtitle: "Maximum Space Utilization",
    desc: "Comprehensive range of advanced racking and storage solutions designed to maximize your warehouse capacity. From semi-automated shuttle systems to multi-tier mezzanine structures.",
    gradient: "from-blue-600 to-cyan-700",
    bgGlow: "from-blue-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    subs: [
      { slug: "shuttle-racking", name: "Shuttle Racking", tag: "Maximum Space Utilization", img: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg", desc: "Semi-automated high-density storage. Up to 80% more capacity than regular solutions. LIFO and FIFO possible. Speed: 0.8 m/s loaded. Load capacity: 25-1500 kg." },
      { slug: "conventional-pallet-racking", name: "Conventional Pallet Racking", tag: "Selectivity", img: "https://sps-intl.com/wp-content/uploads/2021/04/conventional-pallet-racking-warehouse.jpg", desc: "Most universal system for direct single access to each pallet. Total stock control. Maximum adaptability to any load type." },
      { slug: "drive-in-racking", name: "Drive-in Racking", tag: "Zero Dead Space", img: "https://sps-intl.com/wp-content/uploads/2021/04/conventional-pallet-racking-warehouse.jpg", desc: "Storage by accumulation principle. Up to 85% space utilization. LIFO and FIFO systems." },
      { slug: "pallet-live-storage", name: "Pallet Live Storage", tag: "Efficient & Ultra-Dense", img: "https://sps-intl.com/wp-content/uploads/2021/04/conventional-pallet-racking-warehouse.jpg", desc: "Gravity-based FIFO/LIFO storage. Fewer aisles needed. Back-up stock in each lane." },
      { slug: "long-span-shelving", name: "Long Span Shelving", tag: "Storage for All Requirements", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Manual selection shelving for medium-sized goods. Adjustable shelf levels." },
      { slug: "light-shelving", name: "Light Shelving", tag: "Spare Parts and Archive", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Light duty shelving for spare parts, archives and small items." },
      { slug: "mezzanine-racking-system", name: "Mezzanine Racking System", tag: "Easy Access Multi Floor", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Multi-tier system creating additional workspace. Totally dismountable and re-usable." },
    ],
  },
  {
    id: "forklifts",
    title: "STILL Forklift Trucks",
    subtitle: "Simply Efficient",
    desc: "STILL provides the right truck for every situation. Highly optimized in strength, precision, ergonomics, safety and environmental responsibility.",
    gradient: "from-[#d4890a] to-[#a06800]",
    bgGlow: "from-[#d4890a]/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
    subs: [
      { slug: "rx-50-10-16t", name: "RX 50 Electric Forklifts", tag: "Compact electric power", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Zero emission, quiet operation. 1.0 – 1.6t capacity. Ideal for indoor use." },
      { slug: "rx-60-25-35t", name: "RX 60 Electric 2.5-3.5t", tag: "Heavy duty electric", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Powerful electric forklift for heavy duty indoor applications." },
      { slug: "rx-60-35-50t", name: "RX 60 Electric 3.5-5.0t", tag: "Medium-heavy electric", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "3.5 – 5.0t electric forklift for demanding operations." },
      { slug: "rx-70-16-20t", name: "RX 70 Diesel/LP Gas", tag: "Everything is covered", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg", desc: "Powerful and versatile. 1.6 – 8.0t diesel and LP gas. Outdoor and heavy duty." },
      { slug: "fm-x", name: "FM-X Reach Truck", tag: "Innovation at every level", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "High lift heights in narrow aisles. Excellent visibility and ergonomics." },
      { slug: "fm-x-se", name: "FM-X SE Reach Truck", tag: "Special edition", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Special edition reach truck with enhanced features." },
      { slug: "opx-20-25-plus", name: "OPX Order Pickers", tag: "Our professionals", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg", desc: "Efficient order picking at various heights. Operator platform models." },
      { slug: "platform-trucks-tractors", name: "Platform Trucks & Tractors", tag: "Trucks for material movements", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Efficient internal transport solutions. Various configurations." },
      { slug: "high-lift-pallet-trucks", name: "High Lift Pallet Trucks", tag: "Outreach themselves", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg", desc: "Combines pallet truck with lift table functionality." },
      { slug: "low-lift-pallet-trucks", name: "Low Lift Pallet Trucks", tag: "Practical and convenient", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Electric and manual options. Ideal for short distances." },
      { slug: "hand-pallet-trucks", name: "Hand Pallet Trucks", tag: "Simply moving more", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg", desc: "Robust and ergonomic manual pallet transport." },
      { slug: "explosion-protection", name: "Explosion Protection", tag: "Explosive Atmospheres", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Certified trucks for potentially explosive atmospheres." },
    ],
  },
  {
    id: "doors",
    title: "Door Solutions",
    subtitle: "Smart Solutions for Every Facility",
    desc: "Don't limit yourself to traditional doors. We provide smart solutions for industrial facilities, commercial buildings, and residential projects.",
    gradient: "from-purple-600 to-violet-700",
    bgGlow: "from-purple-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/industrial-1.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    subs: [
      { slug: "sectional-doors", name: "Industrial Sectional Doors", tag: "Space-saving door systems", img: "https://sps-intl.com/wp-content/uploads/2021/04/operator-industrial-sectional-doors-500x500-1.png", desc: "Adaptable to different industrial facilities using various track applications." },
      { slug: "high-speed-doors", name: "PVC High Speed Doors", tag: "Rapid operation", img: "https://sps-intl.com/wp-content/uploads/2021/04/banner2.jpg", desc: "Fast opening and closing for high traffic areas. Energy efficient." },
      { slug: "rolling-shutters", name: "Rolling Shutters & Grilles", tag: "Security and ventilation", img: "https://sps-intl.com/wp-content/uploads/2021/04/99-1.jpg", desc: "Security shutters and grilles for commercial and industrial use." },
      { slug: "cold-chain-doors", name: "Cold Chain Solutions", tag: "Temperature control", img: "https://sps-intl.com/wp-content/uploads/2021/04/999.jpg", desc: "Insulated doors for cold storage and temperature sensitive goods." },
      { slug: "hinged-doors", name: "Hinged Doors", tag: "Barrier-free access", img: "https://sps-intl.com/wp-content/uploads/2021/04/industrial2-1.jpg", desc: "Hinged doors with operators for public areas and workplaces." },
      { slug: "garage-doors", name: "Garage Doors", tag: "Personalize your home", img: "https://sps-intl.com/wp-content/uploads/2021/04/33.jpg", desc: "Residential and commercial garage door solutions." },
      { slug: "air-curtains", name: "Air Curtains", tag: "HVAC and energy saving", img: "https://sps-intl.com/wp-content/uploads/2022/06/VCST4_CZ_Olomouc_Moritz-Gallery-1.png", desc: "Air curtains, heat recovery units and HVAC products." },
      { slug: "loading-dock", name: "Loading Dock Solutions", tag: "Complete loading bays", img: "https://sps-intl.com/wp-content/uploads/2021/04/22.jpg", desc: "Dock levellers, shelters, seals and complete loading bay systems." },
    ],
  },
  {
    id: "haulotte",
    title: "HAULOTTE Access Platforms",
    subtitle: "Robust Aerial Work Platform Specialist",
    desc: "Haulotte is one of the world's leading manufacturers of people and material lifting equipment. Comprehensive range for equipment rental and manufacturing sectors.",
    gradient: "from-emerald-600 to-teal-700",
    bgGlow: "from-emerald-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
    subs: [
      { slug: "compact-8", name: "Compact 8", tag: "Indoor electric scissor", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "8m working height. Compact and agile for indoor applications." },
      { slug: "compact-12", name: "Compact 12", tag: "12m electric scissor", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "12m working height. Versatile electric scissor lift." },
      { slug: "hs15-e-pro", name: "HS15 E PRO", tag: "15m heavy duty electric", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "15m working height. Heavy duty electric scissor lift." },
      { slug: "compact-10-dx", name: "Compact 10/12 DX", tag: "Diesel scissor lifts", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Diesel scissor lifts for outdoor applications." },
      { slug: "ht23-rtj-o", name: "HT23 RTJ O", tag: "23m telescopic boom", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "23m outreach. Telescopic boom for maximum horizontal reach." },
      { slug: "ht16-rtj-pro", name: "HT16 RTJ Pro", tag: "16m telescopic boom", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "16m working height. Professional telescopic boom lift." },
      { slug: "ha16-rtj", name: "HA16 RTJ", tag: "16m articulating boom", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "16m working height. Articulating boom for up and over access." },
      { slug: "ha26-rtj-o", name: "HA26 RTJ O", tag: "26m articulating boom", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "26m working height. Large articulating boom lift." },
      { slug: "hla16-px", name: "HLA 16 PX", tag: "Self-propelled boom", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Self-propelled boom lift for outdoor applications." },
      { slug: "star-6", name: "Star 6", tag: "Compact vertical mast", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Compact vertical mast lift for tight spaces." },
      { slug: "quick-up-8", name: "Quick Up 8", tag: "Push-around platform", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Lightweight push-around platform for light maintenance." },
      { slug: "htl-3207", name: "HTL 3207", tag: "Telehandler", img: "https://sps-intl.com/wp-content/uploads/2021/07/compact-12.jpg", desc: "Telescopic handler for construction and agriculture." },
    ],
  },
  {
    id: "lithium",
    title: "Lithium Ion Batteries",
    subtitle: "EIKTO Energy Solutions",
    desc: "SPS partners with EIKTO, a global supplier of new energy applications. Specialized in lithium ion batteries for industrial vehicles, forklifts and solar storage.",
    gradient: "from-rose-600 to-pink-700",
    bgGlow: "from-rose-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    subs: [
      { slug: "forklift-batteries", name: "Forklift Batteries", tag: "Industrial vehicle power", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Lithium ion batteries for forklift trucks and industrial vehicles." },
    ],
  },
  {
    id: "pallets",
    title: "Pallets & Packaging",
    subtitle: "Tight and Safe",
    desc: "Complete range of plastic pallets and packaging solutions. From industrial pallets to hygiene series, stretch wrapping machines.",
    gradient: "from-amber-600 to-orange-700",
    bgGlow: "from-amber-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    subs: [
      { slug: "plastic-pallets", name: "Plastic Pallets", tag: "Multi-talented industrial pallet", img: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg", desc: "CS3, EURO H1, D1, CR3, H3 pallets for every industry." },
      { slug: "stretch-wrapping-machines", name: "Stretch Wrapping Machines", tag: "Turntable wrapping", img: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg", desc: "Atlanta Stretch machines. Easy installation, low maintenance." },
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState("storage");
  const current = categories.find((c) => c.id === active)!;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#0a0f1c] overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Our Products</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              Complete <span className="text-gradient">Solutions</span>
            </h1>
            <p className="text-white/40 text-lg max-w-2xl">
              From storage systems to forklift trucks, industrial doors to access platforms — we provide everything your warehouse needs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-none py-1 -mx-4 px-4 sm:mx-0 sm:px-0 gap-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex-shrink-0 px-5 py-3 rounded-lg font-semibold text-sm transition-all duration-300 whitespace-nowrap ${
                  active === cat.id
                    ? "bg-[#0a0f1c] text-white shadow-lg"
                    : "text-gray-400 hover:text-[#0a0f1c] hover:bg-gray-50"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Category */}
      <section className="py-20 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-center text-center mb-16">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${current.gradient} flex items-center justify-center text-white mb-6 shadow-xl`}>
                {current.icon}
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c] mb-4">{current.title}</h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">{current.desc}</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {current.subs.map((sub, i) => (
              <ScrollReveal key={sub.slug} delay={i * 0.06}>
                <Link href={`/products/${sub.slug}`} className="group block glass-card rounded-2xl overflow-hidden h-full flex flex-col">
                  <div className="image-overlay h-48">
                    <img src={sub.img} alt={sub.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-widest mb-2 bg-gradient-to-r ${current.gradient} bg-clip-text text-transparent`}>
                      {sub.tag}
                    </span>
                    <h3 className="font-bold text-lg text-[#0a0f1c] mb-2 group-hover:text-[#d4890a] transition-colors">{sub.name}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed flex-1">{sub.desc}</p>
                    <span className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#d4890a] group-hover:text-[#a06800] transition-colors">
                      Learn More
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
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
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Need a Custom Solution?</h2>
            <p className="text-white/40 mb-8">Contact us for a tailored warehouse solution. We study your construction and plans to provide the best solutions.</p>
            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]">
              Get Free Consultation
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
