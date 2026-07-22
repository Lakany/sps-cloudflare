"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { useState } from "react";
import { subServices } from "@/lib/services-data";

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
      { name: "Shuttle Racking", tag: "Maximum Space Utilization", img: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle-1.jpg", desc: "Semi-automated high-density storage. Up to 80% more capacity than regular solutions. LIFO and FIFO possible. Speed: 0.8 m/s loaded. Load capacity: 25-1500 kg." },
      { name: "Conventional Pallet Racking", tag: "Selectivity", img: "https://sps-intl.com/wp-content/uploads/2021/04/conventional-pallet-racking-warehouse.jpg", desc: "Most universal system for direct single access to each pallet. Total stock control. Maximum adaptability to any load type. Can be combined with longspan beams." },
      { name: "Drive-in Racking", tag: "Zero Dead Space", img: "https://sps-in1.com/wp-content/uploads/2021/05/drive-in-racking-food-industry.jpg", desc: "Storage by accumulation principle. Up to 85% space utilization. LIFO and FIFO systems. Three types: single drive-in, double drive-in, and drive-through." },
      { name: "Pallet Live Storage", tag: "Efficient & Ultra-Dense", img: "https://sps-intl.com/wp-content/uploads/2021/04/live.jpg", desc: "Gravity-based FIFO/LIFO storage. Fewer aisles needed. Back-up stock in each lane. Reduces travel time and energy costs." },
      { name: "Long Span Shelving", tag: "Storage for All Requirements", img: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle1111.jpg", desc: "Manual selection shelving for medium-sized goods. Adjustable shelf levels. Easy installation and reconfiguration." },
      { name: "Light Shelving", tag: "Spare Parts and Archive", img: "https://sps-intl.com/wp-content/uploads/2021/05/live2.jpg", desc: "Light duty shelving for spare parts, archives and small items. Easy access and organization." },
      { name: "Mezzanine Racking System", tag: "Easy Access Multi Floor", img: "https://sps-intl.com/wp-content/uploads/2021/05/multi.jpg", desc: "Multi-tier system creating additional workspace. Heavy or light duty shelving with walkways, railings, stairs. Totally dismountable and re-usable." },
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
      { name: "Electric Forklift Trucks", tag: "The right solution for any application", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg", desc: "Zero emission, quiet operation. Various capacity ranges. Ideal for indoor use." },
      { name: "Diesel and LP Gas Forklift Trucks", tag: "Everything is covered", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg", desc: "Powerful and versatile. Suitable for outdoor and heavy duty applications." },
      { name: "Reach Trucks", tag: "Innovation at every level", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Schubmaststapler_3840x1400.jpg", desc: "High lift heights in narrow aisles. Excellent visibility and ergonomics." },
      { name: "Platform Trucks and Tractors", tag: "Trucks for material movements", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Wagen-Schlepper_3840x1400.jpg", desc: "Efficient internal transport solutions. Various configurations available." },
      { name: "High Lift Pallet Trucks", tag: "That like to outreach themselves", img: "https://sps-intl.com/wp-content/uploads/2021/04/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Hochhubwagen_3840x1400.jpg", desc: "Combines pallet truck with lift table functionality. Ergonomic working height." },
      { name: "Double Stacker Trucks", tag: "Twice the load - half the time", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_HB_Doppelstock-Hochhubwagen_3840x1400.jpg", desc: "Handle two pallets simultaneously. Doubles productivity." },
      { name: "Low Lift Pallet Trucks", tag: "Practical and convenient", img: "https://sps-intl.com/wp-content/uploads/2021/04/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Niederhubwagen_3840x1400.jpg", desc: "Electric and manual options. Ideal for short distances." },
      { name: "Order Pickers", tag: "Our professionals for every dimension", img: "https://sps-intl.com/wp-content/uploads/2021/03/OPX_Kommissionierer_Neufahrzeuge_Hauptbuehne.jpg", desc: "Efficient order picking at various heights. Operator platform models." },
      { name: "Order Picking Stacker Trucks", tag: "High up in very narrow aisles", img: "https://sps-intl.com/wp-content/uploads/2021/03/MX-X_Schmalgangstapler_Neufahrzeuge_Hauptbuehne.jpg", desc: "For very narrow aisle warehouses. Maximum storage density." },
      { name: "Tugger Trains", tag: "The STILL LiftRunner", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Routenzug-Einsatz-2_HB_3840x1400.jpg", desc: "Efficient batch picking and internal transport. Modular system." },
      { name: "Hand Pallet Trucks", tag: "Simply moving more", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Handhubwagen_3840x1400.jpg", desc: "Robust and ergonomic manual pallet transport." },
      { name: "Explosion Protection", tag: "Intralogistics for Explosive Atmospheres", img: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Gabelseiten_EX-Schutz_3840x1400.jpg", desc: "Certified trucks for potentially explosive atmospheres." },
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
      { name: "Industrial Sectional Doors", tag: "Space-saving door systems", img: "https://sps-intl.com/wp-content/uploads/2021/04/operator-industrial-sectional-doors-500x500-1.png", desc: "Adaptable to different industrial facilities using various track applications." },
      { name: "PVC High Speed Doors", tag: "Rapid operation", img: "https://sps-intl.com/wp-content/uploads/2021/04/banner2.jpg", desc: "Fast opening and closing for high traffic areas. Energy efficient." },
      { name: "Rolling Shutters & Grilles", tag: "Security and ventilation", img: "https://sps-intl.com/wp-content/uploads/2021/04/99-1.jpg", desc: "Security shutters and grilles for commercial and industrial use." },
      { name: "Cold Chain Solutions", tag: "Temperature control", img: "https://sps-intl.com/wp-content/uploads/2021/04/999.jpg", desc: "Insulated doors for cold storage and temperature sensitive goods." },
      { name: "Hinged Doors", tag: "Barrier-free access", img: "https://sps-intl.com/wp-content/uploads/2021/04/industrial2-1.jpg", desc: "Hinged doors with operators for public areas and workplaces." },
      { name: "Garage Doors", tag: "Personalize your home", img: "https://sps-intl.com/wp-content/uploads/2021/04/33.jpg", desc: "Residential and commercial garage door solutions." },
      { name: "Air Curtains", tag: "HVAC and energy saving", img: "https://sps-intl.com/wp-content/uploads/2022/06/VCST4_CZ_Olomouc_Moritz-Gallery-1.png", desc: "Air curtains, heat recovery units and HVAC products." },
    ],
  },
  {
    id: "haulotte",
    title: "HAULOTTE Access Platforms",
    subtitle: "Robust Aerial Work Platform Specialist",
    desc: "Haulotte is one of the world's leading manufacturers of people and material lifting equipment. Comprehensive range for equipment rental and manufacturing sectors.",
    gradient: "from-emerald-600 to-teal-700",
    bgGlow: "from-emerald-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/turkish_technic_1_1500x1000.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
    subs: [
      { name: "Vertical Masts", tag: "Compact vertical lift", img: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-mat.png", desc: "Compact vertical mast lifts for tight spaces." },
      { name: "Push-Arounds", tag: "Manual push platforms", img: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-push.png", desc: "Lightweight push-around platforms for light maintenance." },
      { name: "Scissor Lifts", tag: "Electric and diesel scissor lifts", img: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-cis.png", desc: "Electric and diesel scissor lifts for various heights." },
      { name: "Telehandlers", tag: "Versatile material handling", img: "https://sps-intl.com/wp-content/uploads/2021/07/picto-cha-tel.png", desc: "Telescopic handlers for construction and agriculture." },
      { name: "Telescopic Booms", tag: "Maximum reach", img: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-tel.png", desc: "Telescopic boom lifts for maximum horizontal reach." },
      { name: "Self Propelled Booms", tag: "Engineered for efficiency", img: "https://sps-intl.com/wp-content/uploads/2021/07/lightweight_boom.png", desc: "Self-propelled boom lifts for outdoor applications." },
      { name: "Trailer-Mounted Booms", tag: "Portable reach", img: "https://sps-intl.com/wp-content/uploads/2021/07/trailer_mounted_boom.png", desc: "Trailer-mounted booms for easy transport." },
      { name: "Articulating Booms", tag: "Up and over access", img: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-art.png", desc: "Articulating boom lifts for up and over access." },
    ],
  },
  {
    id: "lithium",
    title: "Lithium Ion Batteries",
    subtitle: "EIKTO Energy Solutions",
    desc: "SPS partners with EIKTO, a global supplier of new energy applications. Specialized in lithium ion batteries for industrial vehicles, forklifts and solar storage.",
    gradient: "from-rose-600 to-pink-700",
    bgGlow: "from-rose-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2024/06/1212.png",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    subs: [
      { name: "Forklift Batteries", tag: "Industrial vehicle power", img: "https://sps-intl.com/wp-content/uploads/2024/06/1212.png", desc: "Lithium ion batteries for forklift trucks and industrial vehicles." },
      { name: "Solar Storage", tag: "Renewable energy solutions", img: "https://sps-intl.com/wp-content/uploads/2024/06/cell-high-solution-pic.png", desc: "Batteries for solar system storage applications." },
      { name: "Heavy Duty Batteries", tag: "Truck and heavy machinery", img: "https://sps-intl.com/wp-content/uploads/2024/06/222.png", desc: "Lithium ion batteries for heavy duty trucks and machinery." },
    ],
  },
  {
    id: "pallets",
    title: "Pallets & Packaging",
    subtitle: "Tight and Safe",
    desc: "Complete range of plastic pallets and packaging solutions. From industrial pallets to hygiene series, stretch wrapping machines and carton strappers.",
    gradient: "from-amber-600 to-orange-700",
    bgGlow: "from-amber-500/10",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/Untitled-2-1.jpg",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    subs: [
      { name: "Plastic Pallets - CS3", tag: "Multi-talented industrial pallet", img: "https://sps-intl.com/wp-content/uploads/2021/05/03_CS3_7mm_standing_front_new-170x300.jpg", desc: "Nearly closed top deck. Ideal for bagged goods and cardboard packaging." },
      { name: "EURO H1 Pallets", tag: "No. 1 hygienic pallet", img: "https://sps-intl.com/wp-content/uploads/2021/05/h1-154x300.jpg", desc: "Standard in meat industry. GS1 stamp. 12+ year service life." },
      { name: "D1 Euro Pallets", tag: "True allrounder", img: "https://sps-intl.com/wp-content/uploads/2021/05/03_D1_NW_schraeg_VS-154x300.jpg", desc: "Just 12 kg tare weight. Versatile distribution pallet." },
      { name: "Stretch Wrapping Machines", tag: "Turntable wrapping", img: "https://sps-intl.com/wp-content/uploads/2021/05/1.png", desc: "Atlanta Stretch machines. Easy installation, low maintenance." },
      { name: "Carton Strappers", tag: "Semi and automatic", img: "https://sps-intl.com/wp-content/uploads/2021/05/25018345bb6882b5bc91b991b0.png", desc: "Semi-automatic and automatic carton strapping machines." },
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
          {/* Category Header */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row gap-10 mb-16 items-start">
              <div className="flex-1">
                <div className={`inline-flex items-center gap-3 w-16 h-16 rounded-2xl bg-gradient-to-br ${current.gradient} text-white mb-6 shadow-xl`}>
                  {current.icon}
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c] mb-4">{current.title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">{current.desc}</p>
              </div>
              <div className="lg:w-[420px] flex-shrink-0">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img src={current.image} alt={current.title} className="w-full h-64 lg:h-72 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/60 to-transparent" />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Sub-services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {current.subs.map((sub, i) => {
              const slug = subServices.find((s) => s.name === sub.name)?.slug;
              return (
                <ScrollReveal key={sub.name} delay={i * 0.06}>
                  <div className="group glass-card rounded-2xl overflow-hidden h-full flex flex-col">
                    <div className="image-overlay h-48">
                      <img src={sub.img} alt={sub.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-widest mb-2 bg-gradient-to-r ${current.gradient} bg-clip-text text-transparent`}>
                        {sub.tag}
                      </span>
                      <h3 className="font-bold text-lg text-[#0a0f1c] mb-2 group-hover:text-[#d4890a] transition-colors">{sub.name}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed flex-1">{sub.desc}</p>
                      {slug && (
                        <Link href={`/products/${slug}`} className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#d4890a] hover:text-[#a06800] transition-colors">
                          Learn More
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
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
