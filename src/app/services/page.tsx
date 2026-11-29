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
    image: "/storage-shuttle.jpg",
    subs: [
      { slug: "shuttle-racking", name: "Shuttle Racking", tag: "High density", img: "/storage-shuttle.jpg", desc: "Semi-automated high-density storage. Up to 80% more capacity than regular solutions. LIFO and FIFO possible." },
      { slug: "conventional-pallet-racking", name: "Conventional Pallet Racking", tag: "Selectivity", img: "/storage-conventional.jpg", desc: "Most universal system for direct single access to each pallet. Total stock control." },
      { slug: "drive-in-racking", name: "Drive-in Racking", tag: "Zero dead space", img: "/storage-drivein.jpg", desc: "Storage by accumulation principle. Up to 85% space utilization. LIFO and FIFO systems." },
      { slug: "pallet-live-storage", name: "Pallet Live Storage", tag: "Efficient & ultra-dense", img: "/storage-pallet-live.jpg", desc: "Gravity-based FIFO/LIFO storage. Fewer aisles needed. Back-up stock in each lane." },
      { slug: "long-span-shelving", name: "Long Span Shelving", tag: "All requirements", img: "/storage-longspan.jpg", desc: "Manual selection shelving for medium-sized goods. Adjustable shelf levels." },
      { slug: "light-shelving", name: "Light Shelving", tag: "Spare parts & archive", img: "/storage-light.jpg", desc: "Light duty shelving for spare parts, archives and small items." },
      { slug: "mezzanine-racking-system", name: "Mezzanine Racking System", tag: "Multi floor", img: "/storage-mezzanine.jpg", desc: "Multi-tier system creating additional workspace. Totally dismountable and re-usable." },
    ],
  },
  {
    id: "forklifts",
    title: "STILL Forklift Trucks",
    subtitle: "Simply Efficient",
    desc: "STILL provides the right truck for every situation. Highly optimized in strength, precision, ergonomics, safety and environmental responsibility.",
    image: "/still-electric.jpg",
    subs: [
      { slug: "rx-50-10-16t", name: "RX 50 Electric Forklifts", tag: "Compact electric", img: "/still-electric.jpg", desc: "Zero emission, quiet operation. 1.0 – 1.6t capacity. Ideal for indoor use." },
      { slug: "rx-60-25-35t", name: "RX 60 Electric 2.5-3.5t", tag: "Heavy duty electric", img: "/still-electric.jpg", desc: "Powerful electric forklift for heavy duty indoor applications." },
      { slug: "rx-60-35-50t", name: "RX 60 Electric 3.5-5.0t", tag: "Medium-heavy", img: "/still-electric.jpg", desc: "3.5 – 5.0t electric forklift for demanding operations." },
      { slug: "rx-70-16-20t", name: "RX 70 Diesel/LP Gas", tag: "Everything covered", img: "/still-diesel.jpg", desc: "Powerful and versatile. 1.6 – 8.0t diesel and LP gas. Outdoor and heavy duty." },
      { slug: "fm-x", name: "FM-X Reach Truck", tag: "Innovation at every level", img: "/still-reach.jpg", desc: "High lift heights in narrow aisles. Excellent visibility and ergonomics." },
      { slug: "fm-x-se", name: "FM-X SE Reach Truck", tag: "Special edition", img: "/still-reach.jpg", desc: "Special edition reach truck with enhanced features." },
      { slug: "opx-20-25-plus", name: "OPX Order Pickers", tag: "Our professionals", img: "/still-picker.jpg", desc: "Efficient order picking at various heights. Operator platform models." },
      { slug: "platform-trucks-tractors", name: "Platform Trucks & Tractors", tag: "Material movement", img: "/still-platform.jpg", desc: "Efficient internal transport solutions. Various configurations." },
      { slug: "high-lift-pallet-trucks", name: "High Lift Pallet Trucks", tag: "Outreach themselves", img: "/still-highlift.jpg", desc: "Combines pallet truck with lift table functionality." },
      { slug: "low-lift-pallet-trucks", name: "Low Lift Pallet Trucks", tag: "Practical & convenient", img: "/still-lowlift.jpg", desc: "Electric and manual options. Ideal for short distances." },
      { slug: "hand-pallet-trucks", name: "Hand Pallet Trucks", tag: "Simply moving more", img: "/still-handpallet.jpg", desc: "Robust and ergonomic manual pallet transport." },
      { slug: "explosion-protection", name: "Explosion Protection", tag: "Explosive atmospheres", img: "/still-explosion.jpg", desc: "Certified trucks for potentially explosive atmospheres." },
    ],
  },
  {
    id: "doors",
    title: "Door Solutions",
    subtitle: "Smart Solutions for Every Facility",
    desc: "Don't limit yourself to traditional doors. We provide smart solutions for industrial facilities, commercial buildings, and residential projects.",
    image: "/door-industrial.jpg",
    subs: [
      { slug: "sectional-doors", name: "Industrial Sectional Doors", tag: "Space-saving", img: "/door-sectional.png", desc: "Adaptable to different industrial facilities using various track applications." },
      { slug: "high-speed-doors", name: "PVC High Speed Doors", tag: "Rapid operation", img: "/door-highspeed.jpg", desc: "Fast opening and closing for high traffic areas. Energy efficient." },
      { slug: "rolling-shutters", name: "Rolling Shutters & Grilles", tag: "Security & ventilation", img: "/door-rolling.jpg", desc: "Security shutters and grilles for commercial and industrial use." },
      { slug: "cold-chain-doors", name: "Cold Chain Solutions", tag: "Temperature control", img: "/door-coldchain.jpg", desc: "Insulated doors for cold storage and temperature sensitive goods." },
      { slug: "hinged-doors", name: "Hinged Doors", tag: "Barrier-free access", img: "/door-hinged.jpg", desc: "Hinged doors with operators for public areas and workplaces." },
      { slug: "garage-doors", name: "Garage Doors", tag: "Personalize your home", img: "/door-garage.jpg", desc: "Residential and commercial garage door solutions." },
      { slug: "air-curtains", name: "Air Curtains", tag: "HVAC & energy saving", img: "/door-aircurtain.png", desc: "Air curtains, heat recovery units and HVAC products." },
      { slug: "loading-dock", name: "Loading Dock Solutions", tag: "Complete loading bays", img: "/door-loadingdock.jpg", desc: "Dock levellers, shelters, seals and complete loading bay systems." },
    ],
  },
  {
    id: "haulotte",
    title: "HAULOTTE Access Platforms",
    subtitle: "Robust Aerial Work Platform Specialist",
    desc: "Haulotte is one of the world's leading manufacturers of people and material lifting equipment. Comprehensive range for equipment rental and manufacturing sectors.",
    image: "/haulotte-compact12.jpg",
    subs: [
      { slug: "compact-8", name: "Compact 8", tag: "Indoor electric scissor", img: "/haulotte-compact8.jpg", desc: "8m working height. Compact and agile for indoor applications." },
      { slug: "compact-12", name: "Compact 12", tag: "12m electric scissor", img: "/haulotte-compact12.jpg", desc: "12m working height. Versatile electric scissor lift." },
      { slug: "hs15-e-pro", name: "HS15 E PRO", tag: "15m heavy duty", img: "/haulotte-hs15epro.jpg", desc: "15m working height. Heavy duty electric scissor lift." },
      { slug: "ht23-rtj-o", name: "HT23 RTJ O", tag: "23m telescopic boom", img: "/haulotte-telescopic.png", desc: "23m outreach. Telescopic boom for maximum horizontal reach." },
      { slug: "ht16-rtj-pro", name: "HT16 RTJ Pro", tag: "16m telescopic boom", img: "/haulotte-articulating.png", desc: "16m working height. Professional telescopic boom lift." },
      { slug: "ha16-rtj", name: "HA16 RTJ", tag: "16m articulating", img: "/haulotte-articulating.png", desc: "16m working height. Articulating boom for up and over access." },
      { slug: "hla16-px", name: "HLA 16 PX", tag: "Self-propelled boom", img: "/haulotte-selfpropelled.png", desc: "Self-propelled boom lift for outdoor applications." },
      { slug: "star-6", name: "Star 6", tag: "Compact vertical mast", img: "/haulotte-mast.png", desc: "Compact vertical mast lift for tight spaces." },
      { slug: "quick-up-8", name: "Quick Up 8", tag: "Push-around platform", img: "/haulotte-pusharound.png", desc: "Lightweight push-around platform for light maintenance." },
      { slug: "htl-3207", name: "HTL 3207", tag: "Telehandler", img: "/haulotte-telehandler.png", desc: "Telescopic handler for construction and agriculture." },
    ],
  },
  {
    id: "lithium",
    title: "Lithium Ion Batteries",
    subtitle: "EIKTO Energy Solutions",
    desc: "SPS partners with EIKTO, a global supplier of new energy applications. Specialized in lithium ion batteries for industrial vehicles, forklifts and solar storage.",
    image: "/battery-eikto.png",
    subs: [
      { slug: "forklift-batteries", name: "Forklift Batteries", tag: "Industrial vehicle power", img: "/battery-eikto.png", desc: "Lithium ion batteries for forklift trucks and industrial vehicles." },
    ],
  },
  {
    id: "pallets",
    title: "Pallets & Packaging",
    subtitle: "Tight and Safe",
    desc: "Complete range of plastic pallets and packaging solutions. From industrial pallets to hygiene series, stretch wrapping machines.",
    image: "/storage-shuttle.jpg",
    subs: [
      { slug: "plastic-pallets", name: "Plastic Pallets", tag: "Multi-talented", img: "/storage-shuttle.jpg", desc: "CS3, EURO H1, D1, CR3, H3 pallets for every industry." },
      { slug: "stretch-wrapping-machines", name: "Stretch Wrapping Machines", tag: "Turntable wrapping", img: "/storage-shuttle.jpg", desc: "Atlanta Stretch machines. Easy installation, low maintenance." },
    ],
  },
];

function Arrow() {
  return (
    <svg className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function Services() {
  const [active, setActive] = useState("storage");
  const current = categories.find((c) => c.id === active)!;

  return (
    <>
      {/* HERO */}
      <section className="relative flex items-end overflow-hidden bg-[#080c14] pb-16 pt-40">
        <img src="/pallet-racking.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e08a1e]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">Catalogue · 01—06</span>
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,10vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-[#f4f1ea]">
            Complete <span className="text-[#e08a1e]">Solutions.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
            From storage systems to forklift trucks, industrial doors to access platforms —
            everything your warehouse needs, from a single accountable partner.
          </p>
        </div>
      </section>

      {/* STICKY CATEGORY RAIL */}
      <section className="sticky top-0 z-30 border-b border-[#14181f]/10 bg-[#f2efe8]/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex gap-6 overflow-x-auto py-1 scrollbar-none -mx-5 px-5 sm:mx-0 sm:px-0">
            {categories.map((cat, i) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex shrink-0 items-baseline gap-2 border-b-2 py-4 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                  active === cat.id
                    ? "border-[#c97610] text-[#14181f]"
                    : "border-transparent text-[#14181f]/40 hover:text-[#14181f]/80"
                }`}
              >
                <span className="text-[9px] text-[#c97610]">{String(i + 1).padStart(2, "0")}</span>
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE CATEGORY */}
      <section className="bg-[#f2efe8] py-16 text-[#14181f] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="mb-6 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">{current.subs.length.toString().padStart(2, "0")} products</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#14181f]/40">{current.subtitle}</span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
                  {current.title}
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#14181f]/60">{current.desc}</p>
              </div>
              <div className="lg:col-span-5">
                <img src={current.image} alt={current.title} className="h-[280px] w-full object-cover sm:h-[360px]" />
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">
                  Fig. {categories.findIndex((c) => c.id === active) + 1} — {current.title}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid gap-px border border-[#14181f]/12 bg-[#14181f]/12 sm:grid-cols-2 lg:grid-cols-3">
            {current.subs.map((sub, i) => (
              <ScrollReveal key={sub.slug} delay={(i % 3) * 0.05}>
                <Link href={`/products/${sub.slug}`} className="group flex h-full flex-col bg-[#f2efe8]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e3d8]">
                    <img src={sub.img} alt={sub.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <span className="absolute left-3 top-3 border border-[#14181f]/15 bg-[#f2efe8]/90 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-[#14181f]/60">
                      {sub.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase leading-tight tracking-wide">{sub.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#14181f]/55">{sub.desc}</p>
                    <span className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c97610]">
                      View product <Arrow />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#e08a1e] py-16 text-[#0b0e14] sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <ScrollReveal>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#0b0e14]/60">Need a custom solution?</span>
              <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">
                Let&apos;s specify your <span className="text-[#f2efe8]">facility.</span>
              </h2>
            </div>
          </ScrollReveal>
          <Link href="/contact" className="group inline-flex shrink-0 items-center justify-between gap-10 bg-[#0b0e14] px-8 py-5 font-semibold text-[#f4f1ea] transition-colors hover:bg-[#14181f]">
            Get a consultation <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
