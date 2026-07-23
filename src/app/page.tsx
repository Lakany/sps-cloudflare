"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import { useEffect, useState } from "react";
import { subServices } from "@/lib/services-data";

const stats = [
  { value: 20, suffix: "+", label: "Years of Excellence" },
  { value: 200, suffix: "+", label: "Team Members" },
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 1000, suffix: "+", label: "Happy Clients" },
];

const brands = [
  { name: "STILL", logo: "/logos/still.jpg", desc: "World leader in intralogistics. Electric, diesel and LPG forklift trucks, warehouse equipment and fully automated solutions.", color: "#FF6600", gradient: "from-[#FF6600] to-[#FF8833]", tagline: "Simply Efficient" },
  { name: "HÖRMANN", logo: "/logos/hoermann.png", desc: "Europe's largest manufacturer of doors. Industrial sectional doors, high-speed PVC doors, garage doors, loading technology.", color: "#FFB800", gradient: "from-[#003366] to-[#004488]", tagline: "Innovation für Tor und Tür" },
  { name: "HAULOTTE", logo: "/logos/haulotte.png", desc: "World leading manufacturer of aerial work platforms. Scissor lifts, telescopic booms, telehandlers and vertical masts.", color: "#E30613", gradient: "from-[#E30613] to-[#ff3344]", tagline: "Reach New Heights" },
  { name: "INKEMA", logo: "/logos/inkema.png", desc: "Spanish specialists in loading bays and industrial doors. Dock levellers, shelters, high-speed doors and complete loading dock solutions.", color: "#D4A017", gradient: "from-[#D4A017] to-[#e6b800]", tagline: "Loading Bay Solutions" },
  { name: "BMP", logo: "/logos/bmp.png", desc: "PT Berca Mandiri Perkasa. Forklift sales, rental, service and spare parts for heavy duty industrial operations.", color: "#333333", gradient: "from-[#333333] to-[#555555]", tagline: "Heavy Duty Solutions" },
  { name: "DITEC", logo: "/logos/ditec.png", desc: "Automatic doors and gate systems. Industrial, commercial and residential door solutions with advanced automation.", color: "#1a171b", gradient: "from-[#1a171b] to-[#333]", tagline: "Smart Automation" },
];

const featuredProducts = subServices.filter(s =>
  ["rx-50-10-16t", "rx-60-25-35t", "compact-8", "compact-12", "hs15-e", "ht23-rtj-o", "shuttle-racking", "sectional-doors", "forklift-batteries", "plastic-pallets"].includes(s.slug)
);

const clients = [
  "Royal Jordanian Airlines",
  "Jordan Free Zones",
  "Aqaba Development Corporation",
  "Arab Potash Company",
  "Jordan Phosphate Mines",
  "Saudi Private Aviation",
];

const productCategories = [
  {
    title: "Forklift Trucks",
    desc: "Electric, diesel and LP gas forklifts from 1.0 to 8.0 tons",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg",
    count: subServices.filter(s => ["electric-forklifts", "diesel-forklifts"].includes(s.categorySlug)).length,
    gradient: "from-[#d4890a] to-[#a06800]",
  },
  {
    title: "Reach Trucks",
    desc: "High lift heights in narrow aisles — FM-X, FM-X SE, FM 4w",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Schubmaststapler_3840x1400.jpg",
    count: subServices.filter(s => s.categorySlug === "reach-trucks").length,
    gradient: "from-blue-600 to-cyan-700",
  },
  {
    title: "Order Pickers",
    desc: "OPX series with semi-autonomous iGo neo options",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/OPX_Kommissionierer_Neufahrzeuge_Hauptbuehne.jpg",
    count: subServices.filter(s => s.categorySlug === "order-pickers").length,
    gradient: "from-emerald-600 to-teal-700",
  },
  {
    title: "Storage Solutions",
    desc: "Shuttle racking, drive-in, pallet live, mezzanine systems",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle.jpg",
    count: subServices.filter(s => s.categorySlug === "storage").length,
    gradient: "from-purple-600 to-violet-700",
  },
  {
    title: "Scissor Lifts",
    desc: "Electric and diesel scissor lifts from 8m to 18m",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/compact-8.jpg",
    count: subServices.filter(s => ["electric-scissor", "diesel-scissor"].includes(s.categorySlug)).length,
    gradient: "from-rose-600 to-pink-700",
  },
  {
    title: "Boom Lifts",
    desc: "Telescopic, articulating and self-propelled boom lifts",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-tel.png",
    count: subServices.filter(s => ["telescopic-booms", "articulating-booms", "self-propelled-booms"].includes(s.categorySlug)).length,
    gradient: "from-amber-600 to-orange-700",
  },
  {
    title: "Industrial Doors",
    desc: "Sectional, high speed, rolling shutters, garage doors",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/industrial-1.jpg",
    count: subServices.filter(s => ["industrial-doors", "doors"].includes(s.categorySlug)).length,
    gradient: "from-sky-600 to-blue-700",
  },
  {
    title: "Pallets & Packaging",
    desc: "Plastic pallets, stretch wrapping, MS boxes",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/Untitled-2-1.jpg",
    count: subServices.filter(s => s.categorySlug === "pallets").length,
    gradient: "from-teal-600 to-emerald-700",
  },
];

function Particles() {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle bg-[#d4890a]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-[#0a0f1c] overflow-hidden">
        <div className="absolute inset-0 hero-grid-animated opacity-40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-blue-500/3 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-purple-500/3 rounded-full blur-[100px]" />
        <Particles />
        <div className="absolute top-20 right-20 w-64 h-64 border border-[#d4890a]/10 animate-morph hidden lg:block" />
        <div className="absolute bottom-32 left-10 w-48 h-48 border border-blue-400/10 animate-morph delay-1000 hidden lg:block" />
        <div className="absolute top-32 left-16 w-3 h-3 bg-[#f0a500]/40 rounded-full animate-float hidden sm:block" />
        <div className="absolute top-52 right-32 w-2 h-2 bg-blue-400/40 rounded-full animate-float delay-300 hidden sm:block" />
        <div className="absolute bottom-40 left-1/3 w-2.5 h-2.5 bg-purple-400/30 rounded-full animate-float delay-500 hidden sm:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-4xl">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 ${mounted ? "animate-fade-up" : "opacity-0"}`}>
              <div className="w-2 h-2 bg-[#d4890a] rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-white/60 uppercase tracking-widest">Warehouse Total Solution Provider</span>
            </div>
            <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-8 ${mounted ? "animate-hero-text delay-200" : "opacity-0"}`}>
              SPACE{" "}
              <span className="text-gradient">SAVER</span>
              <br />
              <span className="text-white/20">INTERNATIONAL</span>
            </h1>
            <p className={`text-lg sm:text-xl text-white/40 max-w-2xl mb-6 leading-relaxed ${mounted ? "animate-fade-up delay-500" : "opacity-0"}`}>
              We exclusively specialize in providing space. From racking systems to forklift trucks, industrial doors to access platforms — we are your complete warehousing partner.
            </p>
            <div className={`mb-10 ${mounted ? "animate-fade-up delay-600" : "opacity-0"}`}>
              <div className="accent-line-animated" style={{ animationDelay: "0.8s" }} />
            </div>
            <div className={`flex flex-wrap gap-4 ${mounted ? "animate-fade-up delay-700" : "opacity-0"}`}>
              <Link
                href="/services"
                className="group relative px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Explore Products
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#a06800] to-[#d4890a] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              <Link href="/about" className="px-8 py-4 border-2 border-white/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-500 hover:bg-white/5">
                About Us
              </Link>
              <Link href="/contact" className="px-8 py-4 border-2 border-white/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-500 hover:bg-white/5">
                Contact
              </Link>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 hidden sm:flex">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.3em]">Scroll</span>
            <div className="w-5 h-9 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-[#d4890a] rounded-full scroll-indicator" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mt-16 px-4 sm:px-0">
        <div className="max-w-6xl mx-auto">
          <div className="glass-dark rounded-2xl p-6 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 shadow-2xl shadow-black/30">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
                  <CountUp target={stat.value} />
                  <span className="text-gradient">{stat.suffix}</span>
                </div>
                <div className="text-[10px] sm:text-xs text-white/30 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* PRODUCT CATEGORIES GRID — like the sps-intl.com screenshot */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16 sm:mb-20">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Our Products</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0a0f1c]">Complete Warehousing Solutions</h2>
              <p className="text-gray-400 mt-4 max-w-xl mx-auto">From storage to material handling, doors to platforms — everything you need</p>
            </div>
          </ScrollReveal>

          {/* Brand logos row */}
          <ScrollReveal>
            <div className="flex items-center justify-center gap-6 sm:gap-10 mb-12 flex-wrap">
              {brands.map((brand) => (
                <div key={brand.name} className="group flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-50 transition-all cursor-pointer">
                  <img src={brand.logo} alt={brand.name} className="h-8 sm:h-10 object-contain group-hover:scale-110 transition-transform" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  <span className="font-bold text-sm text-gray-500 group-hover:text-gray-900 transition-colors hidden sm:inline">{brand.name}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Product category cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {productCategories.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 0.08}>
                <Link href="/services" className="group block">
                  <div className="service-card glass-card rounded-2xl overflow-hidden h-full">
                    <div className="image-overlay h-48">
                      <img src={cat.image} alt={cat.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-base text-[#0a0f1c] group-hover:text-[#d4890a] transition-colors">{cat.title}</h3>
                        <span className="text-xs font-bold text-[#d4890a] bg-[#d4890a]/10 px-2 py-0.5 rounded-full">{cat.count}+</span>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{cat.desc}</p>
                      <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#d4890a] opacity-0 group-hover:opacity-100 transition-all">
                        View Products
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* FEATURED PRODUCTS — individual product cards with specs */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d4890a]/3 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Featured Products</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c]">Popular Equipment</h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {featuredProducts.map((product, i) => (
              <ScrollReveal key={product.slug} delay={i * 0.06}>
                <Link href={`/products/${product.slug}`} className="group block">
                  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                    <div className="relative h-44 bg-gray-50 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-bold text-[#d4890a] bg-[#d4890a]/10 px-2 py-1 rounded-full uppercase">{product.category.split(" ")[0]}</span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-bold text-sm text-[#0a0f1c] group-hover:text-[#d4890a] transition-colors mb-1">{product.name}</h3>
                      <p className="text-xs text-gray-400 mb-3 flex-1">{product.tag}</p>
                      {product.specs && (
                        <div className="flex flex-wrap gap-1.5">
                          {product.specs.slice(0, 2).map((spec) => (
                            <span key={spec.label} className="text-[10px] bg-gray-50 text-gray-500 px-2 py-1 rounded-md">
                              {spec.value}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link href="/services" className="inline-flex items-center gap-3 px-8 py-4 bg-[#0a0f1c] hover:bg-[#1a3a6b] text-white rounded-xl font-bold transition-all duration-500 group">
                View All Products
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-28 sm:py-36 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">About Us</span>
                <h2 className="text-4xl md:text-5xl font-black text-[#0a0f1c] leading-tight mb-6">
                  We Exclusively Specialize in{" "}
                  <span className="text-gradient">Providing Space</span>
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  SPACE SAVER INTL was established in 2004 with modern ideas and up to date standards, having vision for the future of industrial and commercial projects. We became one of the main solutions providers for racking and advanced storage solutions, material handling equipment, forklift trucks, industrial doors and loading technology equipment.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8">
                  Operating from Marka, Amman, we serve clients across Jordan and neighboring countries with unchallenged dedication to quality, competitive pricing, and comprehensive after-sales service.
                </p>
                <Link href="/about" className="inline-flex items-center gap-3 px-6 py-3 bg-[#0a0f1c] hover:bg-[#1a3a6b] text-white rounded-xl font-semibold transition-all duration-500 group">
                  Our Full Story
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#d4890a]/10 to-blue-500/10 rounded-3xl blur-3xl" />
                <div className="relative bg-gradient-to-br from-[#0a0f1c] to-[#111827] rounded-2xl p-8 text-white shadow-2xl">
                  <div className="space-y-6">
                    {[
                      { title: "Quality Guaranteed", desc: "Premium products from world-class manufacturers" },
                      { title: "Full Service", desc: "Design, supply, installation, and maintenance" },
                      { title: "Regional Coverage", desc: "Serving Jordan and the entire Middle East" },
                      { title: "After-Sales Support", desc: "Comprehensive maintenance and spare parts" },
                    ].map((item, i) => (
                      <div key={item.title} className="flex items-start gap-4 group">
                        <div className="bg-gradient-to-br from-[#d4890a] to-[#a06800] rounded-xl p-2.5 shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-[#d4890a]/20">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-bold text-sm mb-0.5">{item.title}</h3>
                          <p className="text-xs text-white/40">{item.desc}</p>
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

      {/* Clients Marquee */}
      <section className="py-16 sm:py-20 bg-[#0a0f1c] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <ScrollReveal>
            <div className="text-center">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Trusted By</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">Our Clients</h2>
            </div>
          </ScrollReveal>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#0a0f1c] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#0a0f1c] to-transparent z-10" />
          <div className="flex marquee-fast sm:marquee">
            {[...clients, ...clients, ...clients].map((client, i) => (
              <div key={i} className="flex-shrink-0 px-3 sm:px-6 py-3">
                <div className="glass rounded-lg sm:rounded-xl px-5 sm:px-8 py-3 sm:py-5 whitespace-nowrap">
                  <span className="text-white/40 font-semibold text-xs sm:text-sm tracking-wide">{client}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Dealers */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4890a]/3 rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Authorized Dealer</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a0f1c]">Our Agencies</h2>
              <p className="text-gray-400 mt-4 max-w-xl mx-auto">Exclusive partnerships with world-class manufacturers for complete warehousing solutions</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {brands.map((brand, i) => (
              <ScrollReveal key={brand.name} delay={i * 0.08}>
                <div className="group relative">
                  <div className="bg-white rounded-2xl border border-gray-100 p-5 h-full flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[170px] relative overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${brand.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${brand.color}08 0%, transparent 70%)` }} />
                    <div className="h-16 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-500 relative z-10">
                      <img src={brand.logo} alt={brand.name} className="max-h-14 max-w-[120px] object-contain" onError={(e) => { const t = e.target as HTMLImageElement; t.style.display = "none"; t.nextElementSibling?.classList.remove("hidden"); }} />
                      <span className="hidden font-black text-xl" style={{ color: brand.color }}>{brand.name}</span>
                    </div>
                    <h3 className="font-bold text-sm text-[#0a0f1c] relative z-10">{brand.name}</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5 relative z-10 uppercase tracking-widest">{brand.tagline}</p>
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 z-50 group-hover:translate-y-0 translate-y-2">
                    <div className="rounded-2xl p-5 shadow-2xl relative" style={{ background: `linear-gradient(135deg, ${brand.color}f0, ${brand.color}cc)` }}>
                      <div className="flex items-center gap-3 mb-2">
                        <img src={brand.logo} alt={brand.name} className="h-6 object-contain brightness-0 invert" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        <span className="font-bold text-white text-sm">{brand.name}</span>
                      </div>
                      <p className="text-white/80 text-xs leading-relaxed">{brand.desc}</p>
                    </div>
                    <div className="w-3 h-3 rotate-45 mx-auto -mt-1.5" style={{ background: `${brand.color}cc` }} />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl font-black text-[#0a0f1c]">The SPS Advantage</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Warehouse Total Solution", desc: "We don't sell products alone. We study your construction and plans to provide complete solutions.", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" },
              { title: "20+ Years Experience", desc: "Established in 2004, over 20 years of expertise in warehousing solutions across Jordan and the Middle East.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
              { title: "6 Maintenance Teams", desc: "Quick response with 6 dedicated maintenance teams ready to serve you with latest tools.", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
              { title: "Spare Parts Warehouse", desc: "Our own spare parts warehouse ensures no delays. If not in stock, obtained in a short time.", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
              { title: "Battery Services", desc: "Latest equipment for battery inspection, diagnosis, repairs and regeneration.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { title: "Regional Coverage", desc: "Serving clients across Jordan and neighboring countries with dedication to quality.", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-7 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4890a] to-[#a06800] flex items-center justify-center text-white mb-5 shadow-lg shadow-[#d4890a]/20">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg text-[#0a0f1c] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-4">Get Started</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0a0f1c] mb-6">
              Ready to Optimize{" "}
              <span className="text-gradient">Your Warehouse?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              Contact us today for a free consultation. Our team will help you find the perfect solution for your warehousing needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="group px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]">
                <span className="flex items-center gap-3">
                  Contact Us
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              <a href="tel:+96264899800" className="px-8 py-4 border-2 border-[#0a0f1c]/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-[#0a0f1c]/60 hover:text-[#0a0f1c] transition-all duration-500">
                Call: +962 6 4899 800
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
