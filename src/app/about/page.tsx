"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex items-end overflow-hidden bg-[#080c14] pb-16 pt-40">
        <img src="/warehouse-interior.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e08a1e]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">Established 2004 · Amman, Jordan</span>
          </div>
          <h1 className="max-w-5xl font-[family-name:var(--font-display)] text-[clamp(3.5rem,10vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-[#f4f1ea]">
            Space Saver <span className="text-[#e08a1e]">International.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
            One of Jordan&apos;s leading solution providers for warehousing and material handling —
            serving industrial and commercial projects across the Middle East since 2004.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <ScrollReveal className="lg:col-span-7">
            <div className="mb-8 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">01</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Our story</span>
            </div>
            <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-6xl">
              We exclusively specialize in <span className="text-[#c97610]">providing space.</span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#14181f]/65">
              <p><strong className="font-semibold text-[#14181f]">SPACE SAVER INTL was established in 2004</strong> with modern ideas and up-to-date standards, with a clear vision for the future of industrial and commercial projects in Jordan and the region. We became one of the main solutions providers for racking and advanced storage systems, material handling equipment, forklift trucks, industrial doors and loading technology.</p>
              <p>We are one of the leading providers of advanced racking solutions, moving toward a high stage in this field by delivering projects with the highest quality of performance.</p>
              <p>Our purpose is to bring the latest technology to the market, supporting our products with up-to-date tools and continuously responding to customer and project requirements.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-5 lg:pt-20" delay={0.1}>
            <div className="space-y-px border border-[#14181f]/12 bg-[#14181f]/12">
              {[
                { n: "01", t: "Our Mission", d: "To be among the best solution providers for material handling, advanced storage, industrial doors and loading equipment — improving workflow with safer, more efficient, higher-quality systems." },
                { n: "02", t: "Core Business", d: "We don't only supply products. We study construction drawings and plans to specify storage systems, warehouses, forklifts and doors that optimize space safely." },
                { n: "03", t: "After-Sales Service", d: "The strongest support in the market: maintenance teams, spare parts and guidance for consultancies and contractors choosing the right application." },
              ].map((item) => (
                <div key={item.n} className="bg-[#f2efe8] p-6">
                  <span className="font-mono text-[11px] text-[#c97610]">{item.n}</span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide">{item.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#14181f]/55">{item.d}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FACTS */}
      <section className="border-y border-[#e08a1e]/20 bg-[#0b0e14]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-[#e08a1e]/15 md:grid-cols-4 md:divide-x">
          {[
            { n: "2004", l: "Established" },
            { n: "20+", l: "Years in business" },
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

      {/* TIMELINE */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <div className="mb-12 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">02</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Our journey</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-5xl font-bold uppercase tracking-tight sm:text-6xl">Milestones.</h2>
          </ScrollReveal>
          <div className="mt-12 border-t border-[#14181f]/15">
            {[
              { year: "2004", title: "Founded", desc: "SPACE SAVER INTL established in Amman, Jordan with a vision for industrial excellence." },
              { year: "2010", title: "STILL Partnership", desc: "Authorized dealer for STILL forklifts, expanding material handling capabilities." },
              { year: "2015", title: "HAULOTTE Partnership", desc: "Added HAULOTTE access platforms, covering aerial work solutions." },
              { year: "2020", title: "Regional Expansion", desc: "Expanded operations across Jordan and neighbouring markets." },
              { year: "2024", title: "EIKTO Lithium", desc: "Partnered with EIKTO for lithium-ion battery solutions, leading the energy transition." },
            ].map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.05}>
                <div className="grid grid-cols-[80px_1fr] gap-4 border-b border-[#14181f]/15 py-7 sm:grid-cols-[140px_1fr_1.2fr] sm:gap-8">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#c97610] sm:text-4xl">{item.year}</span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold uppercase tracking-wide sm:text-3xl">{item.title}</h3>
                  <p className="col-span-2 text-sm leading-relaxed text-[#14181f]/55 sm:col-span-1">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#e08a1e] py-16 text-[#0b0e14] sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <ScrollReveal>
            <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">
              Work with us on your <span className="text-[#f2efe8]">next project.</span>
            </h2>
          </ScrollReveal>
          <Link href="/contact" className="group inline-flex shrink-0 items-center justify-between gap-10 bg-[#0b0e14] px-8 py-5 font-semibold text-[#f4f1ea] transition-colors hover:bg-[#14181f]">
            Get in touch
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
