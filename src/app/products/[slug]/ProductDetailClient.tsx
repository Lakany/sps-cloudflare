"use client";

import { subServices, type SubService } from "@/lib/services-data";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

function Arrow() {
  return (
    <svg className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function ProductHero({ service }: { service: SubService }) {
  return (
    <section className="relative flex items-end overflow-hidden bg-[#080c14] pb-14 pt-36">
      <img src={service.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/75 to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/35">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-white">Products</Link>
          <span>/</span>
          <span className="text-white/55">{service.category}</span>
          <span>/</span>
          <span className="text-[#e08a1e]">{service.name}</span>
        </nav>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#e08a1e]">{service.tag}</span>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(3rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-[#f4f1ea]">
              {service.name}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/55">{service.description}</p>
          </div>
          {service.specs && service.specs.length > 0 && (
            <div className="flex flex-wrap gap-px border border-white/12 bg-white/12">
              {service.specs.slice(0, 3).map((s) => (
                <div key={s.label} className="min-w-[130px] bg-[#080c14] px-4 py-3">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-white/35">{s.label}</div>
                  <div className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-[#f4f1ea]">{s.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function RelatedProducts({ current }: { current: SubService }) {
  const related = subServices
    .filter((s) => s.categorySlug === current.categorySlug && s.slug !== current.slug)
    .slice(0, 4);
  if (related.length === 0) return null;

  return (
    <section className="bg-[#f2efe8] py-16 text-[#14181f] sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">More in {current.category}</span>
        </div>
        <div className="grid gap-px border border-[#14181f]/12 bg-[#14181f]/12 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p, i) => (
            <ScrollReveal key={p.slug} delay={i * 0.05}>
              <Link href={`/products/${p.slug}`} className="group block h-full bg-[#f2efe8]">
                <div className="aspect-[4/3] overflow-hidden bg-[#e8e3d8]">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-4">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold uppercase leading-tight tracking-wide">{p.name}</h3>
                  <p className="mt-1 text-xs text-[#14181f]/50">{p.tag}</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProductDetailClient({ service }: { service: SubService }) {
  return (
    <>
      <ProductHero service={service} />

      <section className="bg-[#f2efe8] py-16 text-[#14181f] sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-7">
            <ScrollReveal>
              <img src={service.image} alt={service.name} className="h-[300px] w-full object-cover sm:h-[460px]" />
              <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#14181f]/40">
                <span>{service.category}</span><span>SPS · Amman, JO</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="mt-12">
                <div className="mb-6 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">01</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">About this product</span>
                </div>
                <p className="max-w-2xl text-base leading-relaxed text-[#14181f]/65">{service.description}</p>
              </div>
            </ScrollReveal>

            {service.features && service.features.length > 0 && (
              <ScrollReveal delay={0.15}>
                <div className="mt-12">
                  <div className="mb-6 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#c97610]">02</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Key features</span>
                  </div>
                  <div className="grid gap-px border border-[#14181f]/12 bg-[#14181f]/12 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <div key={f} className="flex items-start gap-3 bg-[#f2efe8] p-4">
                        <span className="mt-0.5 font-mono text-[10px] text-[#c97610]">↗</span>
                        <span className="text-sm leading-relaxed text-[#14181f]/65">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-8 lg:sticky lg:top-28">
              <ScrollReveal>
                <div className="bg-[#0b0e14] p-7 text-[#f4f1ea]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#e08a1e]">Enquiry</span>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight">Get a quote.</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">Interested in this product? Tell us about your application and we will confirm pricing and availability.</p>
                  <Link href="/contact" className="group mt-6 flex items-center justify-between bg-[#e08a1e] px-6 py-4 font-semibold text-[#0b0e14] transition-colors hover:bg-[#f0a032]">
                    Request quote <Arrow />
                  </Link>
                  <a href="tel:+96264899800" className="mt-3 flex items-center justify-between border border-white/20 px-6 py-4 font-semibold text-white/70 transition-colors hover:border-[#e08a1e] hover:text-[#e08a1e]">
                    +962 6 4899 800 <Arrow />
                  </a>
                </div>
              </ScrollReveal>

              {service.specs && service.specs.length > 0 && (
                <ScrollReveal delay={0.1}>
                  <div>
                    <div className="mb-4 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Specifications</span>
                    </div>
                    <div className="border-t border-[#14181f]/15">
                      {service.specs.map((s) => (
                        <div key={s.label} className="flex items-baseline justify-between gap-6 border-b border-[#14181f]/15 py-3">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#14181f]/45">{s.label}</span>
                          <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-right">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {service.advantages && service.advantages.length > 0 && (
                <ScrollReveal delay={0.15}>
                  <div>
                    <div className="mb-4 flex items-center gap-4 border-t border-[#14181f]/20 pt-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#14181f]/50">Advantages</span>
                    </div>
                    <div className="space-y-2">
                      {service.advantages.map((a) => (
                        <div key={a} className="flex items-start gap-3 text-sm text-[#14181f]/65">
                          <span className="text-[#c97610]">✓</span><span>{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}

              <ScrollReveal delay={0.2}>
                <Link href="/services" className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#c97610]">
                  <svg className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" /></svg>
                  Back to all products
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts current={service} />

      <section className="bg-[#e08a1e] py-16 text-[#0b0e14] sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
          <ScrollReveal>
            <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-5xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-6xl">
              Need this <span className="text-[#f2efe8]">product?</span>
            </h2>
          </ScrollReveal>
          <Link href="/contact" className="group inline-flex shrink-0 items-center justify-between gap-10 bg-[#0b0e14] px-8 py-5 font-semibold text-[#f4f1ea] transition-colors hover:bg-[#14181f]">
            Talk to our team <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
