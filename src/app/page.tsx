"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { subServices } from "@/lib/services-data";
import { useEffect, useState } from "react";

const brands = [
  { name: "STILL", logo: "/logos/still.jpg" },
  { name: "HÖRMANN", logo: "/logos/hoermann.png" },
  { name: "HAULOTTE", logo: "/logos/haulotte.png" },
  { name: "INKEMA", logo: "/logos/inkema.png" },
  { name: "BMP", logo: "/logos/bmp.png" },
  { name: "DITEC", logo: "/logos/ditec.png" },
];

const featured = ["shuttle-racking", "rx-50-10-16t", "compact-8", "sectional-doors", "forklift-batteries"]
  .map((slug) => subServices.find((s) => s.slug === slug))
  .filter(Boolean) as typeof subServices;

const clients = [
  "Royal Jordanian Airlines",
  "Jordan Free Zones",
  "Aqaba Development Corporation",
  "Arab Potash Company",
  "Jordan Phosphate Mines",
  "Saudi Private Aviation",
];

function Label({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-t border-current/20 pt-4 mb-8">
      <span className="font-mono text-[11px] tracking-[0.2em] opacity-50">{index}</span>
      <span className="font-mono text-[11px] tracking-[0.25em] uppercase">{children}</span>
    </div>
  );
}

function Arrow() {
  return (
    <svg className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-[#080c14]">
        <img
          src="/warehouse-interior.jpg"
          alt="Warehouse interior"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.28] grayscale-[35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/80 via-transparent to-transparent" />

        <div className={`relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8 lg:px-10 ${ready ? "animate-fade-up" : "opacity-0"}`}>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e08a1e]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
              Space Saver International · Est. 2004
            </span>
          </div>

          <h1 className="max-w-5xl font-[family-name:var(--font-display)] text-[clamp(4rem,13vw,11rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.02em] text-[#f4f1ea]">
            Warehouse
            <br />
            <span className="text-[#e08a1e]">Solutions</span>
            <span className="text-white/25">,</span>
            <br />
            <span className="text-[#f4f1ea]/85">Delivered.</span>
          </h1>

          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-lg text-base leading-relaxed text-white/55 sm:text-lg">
              Racking systems, forklift trucks, industrial doors and access platforms —
              designed, supplied and maintained across Jordan and the Middle East.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/services" className="group inline-flex items-center gap-4 bg-[#e08a1e] px-7 py-4 font-semibold text-[#0b0e14] transition-colors hover:bg-[#f0a032]">
                Explore Products <Arrow />
              </Link>
              <Link href="/about" className="group inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-semibold text-white/70 transition-colors hover:border-[#e08a1e] hover:text-[#e08a1e]">
                Our story <Arrow />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-5 right-5 z-10 hidden items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 sm:flex sm:left-8 sm:right-8 lg:left-10 lg:right-10">
          <span>31°57′N 35°56′E · Amman, Jordan</span>
          <span className="flex items-center gap-2">Scroll <span className="inline-block h-3 w-px bg-[#e08a1e]" /></span>
        </div>
      </section>

      {/* ═══════════ FACTS STRIP ═══════════ */}
      <section className="border-y border-[#e08a1e]/20 bg-[#0b0e14]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-[#e08a1e]/15 md:grid-cols-4 md:divide-x">
          {[
            { n: "2004", l: "Established" },
            { n: "20+", l: "Years in operation" },
            { n: "6", l: "Service teams" },
            { n: "MENA", l: "Regional reach" },
          ].map((f) => (
            <div key={f.l} className="border-b border-[#e08a1e]/15 px-5 py-8 md:border-b-0 sm:px-8">
              <div className="font-[family-name:var(--font-display)] text-4xl font-bold leading-none text-[#f4f1ea] sm:text-5xl">{f.n}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">{f.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ CAPABILITIES ═══════════ */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <Label index="01">What we do</Label>
          </ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-7">
              <h2 className="max-w-xl font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                One partner for the <span className="text-[#c97610]">entire</span> operation.
              </h2>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-5" delay={0.1}>
              <p className="max-w-md text-base leading-relaxed text-[#14181f]/60 lg:pt-3">
                We study your layout and workflow, then specify, install and maintain the
                equipment that keeps goods moving. No fragmented vendors — a single
                accountable partner from design to after-sales.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-14 grid gap-x-8 border-t border-[#14181f]/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Storage systems", d: "Pallet racking, shuttle, drive-in, mezzanine and long-span shelving configured to your space." },
              { n: "02", t: "Material handling", d: "STILL electric, diesel and LPG forklifts, reach trucks, order pickers and pallet trucks." },
              { n: "03", t: "Doors & loading", d: "Industrial sectional, high-speed, cold-chain and dock equipment from HÖRMANN and INKEMA." },
              { n: "04", t: "Access platforms", d: "HAULOTTE scissor lifts, telescopic booms and telehandlers for maintenance and construction." },
            ].map((item) => (
              <div key={item.n} className="group border-b border-[#14181f]/15 py-8 sm:pr-8">
                <span className="font-mono text-[11px] text-[#c97610]">{item.n}</span>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide sm:text-3xl">{item.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#14181f]/55">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRODUCT GALLERY ═══════════ */}
      <section className="bg-[#0b0e14] py-20 text-[#f4f1ea] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <Label index="02">Selected equipment</Label>
          </ScrollReveal>
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Built for the <span className="text-[#e08a1e]">long shift.</span>
            </h2>
            <Link href="/services" className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#e08a1e]">
              View all 90+ products <Arrow />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ScrollReveal key={p.slug} delay={i * 0.05}>
                <Link href={`/products/${p.slug}`} className="group block h-full bg-[#0b0e14]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#131822]">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" loading="lazy" />
                    <span className="absolute left-4 top-4 border border-white/20 bg-[#0b0e14]/80 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/70">
                      {p.category.split(" ")[0]}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase leading-tight tracking-wide">{p.name}</h3>
                      <p className="mt-1 text-sm text-white/40">{p.tag}</p>
                    </div>
                    <span className="mt-1 text-[#e08a1e]"><Arrow /></span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
            <ScrollReveal delay={0.25}>
              <Link href="/services" className="group flex h-full min-h-[260px] flex-col justify-between bg-[#e08a1e] p-6 text-[#0b0e14] transition-colors hover:bg-[#f0a032]">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Full catalogue</span>
                <div>
                  <div className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase leading-none">90+</div>
                  <div className="mt-2 text-sm font-medium">products &amp; configurations</div>
                </div>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
                  View all <Arrow />
                </span>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════ STATEMENT / ABOUT ═══════════ */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <ScrollReveal className="lg:col-span-7">
            <div>
              <Label index="03">Since 2004</Label>
              <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
                We exclusively specialize in <span className="text-[#c97610]">providing space.</span>
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-5 lg:pt-16" delay={0.1}>
            <div>
              <p className="text-base leading-relaxed text-[#14181f]/65">
                Established in Amman with modern standards and a clear view of the region&apos;s
                industrial future, SPACE SAVER INTL became one of Jordan&apos;s main solutions
                providers for racking, material handling, forklifts and industrial doors.
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#14181f]/55">
                Operating from Marka, we serve clients across Jordan and neighbouring markets
                with competitive pricing, engineering support and comprehensive after-sales service.
              </p>
              <Link href="/about" className="group mt-8 inline-flex items-center gap-3 border-b border-[#14181f]/25 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-[#c97610] hover:text-[#c97610]">
                Read our story <Arrow />
              </Link>
            </div>
          </ScrollReveal>
        </div>
        <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-10">
          <img src="/pallet-racking.jpg" alt="Pallet racking installation" className="h-[320px] w-full object-cover sm:h-[460px]" loading="lazy" />
          <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">
            <span>Fig. 01 — High-bay storage installation</span>
            <span>Amman, JO</span>
          </div>
        </div>
      </section>

      {/* ═══════════ PARTNERS ═══════════ */}
      <section className="border-y border-white/10 bg-[#0b0e14] py-16 text-[#f4f1ea]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <Label index="04">Authorized partners</Label>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((b) => (
              <div key={b.name} className="group flex min-h-[120px] items-center justify-center bg-[#0b0e14] p-6">
                <img src={b.logo} alt={b.name} className="max-h-12 max-w-[130px] object-contain opacity-50 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CLIENTS ═══════════ */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <Label index="05">Selected clients</Label>
          </ScrollReveal>
          <div className="grid border-t border-[#14181f]/15 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map((c, i) => (
              <div key={c} className="flex items-baseline gap-5 border-b border-[#14181f]/15 py-6 pr-6">
                <span className="font-mono text-[11px] text-[#c97610]">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide sm:text-3xl">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="relative overflow-hidden bg-[#e08a1e] py-20 text-[#0b0e14] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <Label index="06">Get in touch</Label>
          </ScrollReveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-3xl font-[family-name:var(--font-display)] text-5xl font-extrabold uppercase leading-[0.88] tracking-tight sm:text-7xl lg:text-8xl">
              Let&apos;s plan your <span className="text-[#f2efe8]">next</span> facility.
            </h2>
            <div className="flex flex-col gap-4">
              <Link href="/contact" className="group inline-flex items-center justify-between gap-10 bg-[#0b0e14] px-8 py-5 font-semibold text-[#f4f1ea] transition-colors hover:bg-[#14181f]">
                Start a project <Arrow />
              </Link>
              <a href="tel:+96264899800" className="font-mono text-xs uppercase tracking-[0.2em] text-[#0b0e14]/70 hover:text-[#0b0e14]">
                +962 6 4899 800
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
