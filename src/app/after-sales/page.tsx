"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  { n: "01", title: "Maintenance", desc: "Our goal is optimal reliability and performance through service intervals, agreements and safety checks tailored to your operation. We prevent repairs before they arise, so costs stay planned and your team stays focused." },
  { n: "02", title: "Quick Response", desc: "Six maintenance teams are ready to respond. Our technicians are trained and equipped with the latest tools to diagnose and resolve problems on site, fast." },
  { n: "03", title: "Spare Parts", desc: "Our own spare parts warehouse keeps downtime short. If a part isn't in stock, our supplier network gets it to you in the shortest possible time." },
  { n: "04", title: "Battery Services", desc: "Latest equipment for battery inspection and diagnosis. Full repairs for lead-acid batteries and regeneration of dead cells to extend service life and restore performance." },
];

export default function AfterSales() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex items-end overflow-hidden bg-[#080c14] pb-16 pt-40">
        <img src="/still-service.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e08a1e]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">6 teams · Jordan &amp; region</span>
          </div>
          <h1 className="max-w-5xl font-[family-name:var(--font-display)] text-[clamp(3.5rem,10vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-[#f4f1ea]">
            After sales <span className="text-[#e08a1e]">services.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
            We apply our full expertise to tailored partnership concepts — because a good
            partnership continues long after the equipment is installed.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#f2efe8] py-20 text-[#14181f] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ScrollReveal>
            <div className="mb-12 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">01—04</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Support</span>
            </div>
          </ScrollReveal>
          <div className="grid gap-px border border-[#14181f]/12 bg-[#14181f]/12 sm:grid-cols-2">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={(i % 2) * 0.05}>
                <div className="flex h-full flex-col bg-[#f2efe8] p-8 sm:p-10">
                  <span className="font-mono text-[11px] text-[#c97610]">{s.n}</span>
                  <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight sm:text-5xl">{s.title}</h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#14181f]/60">{s.desc}</p>
                  <div className="mt-8 h-px w-full bg-[#14181f]/12" />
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
              Need service <span className="text-[#f2efe8]">support?</span>
            </h2>
          </ScrollReveal>
          <Link href="/contact" className="group inline-flex shrink-0 items-center justify-between gap-10 bg-[#0b0e14] px-8 py-5 font-semibold text-[#f4f1ea] transition-colors hover:bg-[#14181f]">
            Contact the service team
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
