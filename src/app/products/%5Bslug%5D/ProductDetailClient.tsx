"use client";

import { subServices, type SubService } from "@/lib/services-data";
import Link from "next/link";
import { useEffect, useState } from "react";
import TiltCard from "@/components/TiltCard";
import ScrollReveal from "@/components/ScrollReveal";

function ProductHero({ service }: { service: SubService }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-[70vh] flex items-end bg-[#0a0f1c] overflow-hidden">
      <div className="absolute inset-0">
        <img src={service.image} alt={service.name} className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/80 to-[#0a0f1c]/40" />
      </div>
      <div className="absolute inset-0 hero-grid opacity-20" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#d4890a]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px]" />

      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="particle bg-[#d4890a]"
          style={{
            left: `${(i * 7.3) % 100}%`,
            top: `${(i * 13.7) % 100}%`,
            width: `${(i % 3) + 1}px`,
            height: `${(i % 3) + 1}px`,
            opacity: ((i % 5) * 0.06) + 0.1,
            animationDuration: `${8 + (i % 8)}s`,
            animationDelay: `${(i % 5) * 0.5}s`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <nav className={`flex items-center gap-2 text-sm text-white/30 mb-8 flex-wrap ${mounted ? "animate-fade-up" : "opacity-0"}`}>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <Link href="/services" className="hover:text-white transition-colors">Products</Link>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span className="text-white/50">{service.category}</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span className="text-[#d4890a]">{service.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <span className={`inline-block text-[#d4890a] font-bold text-xs uppercase tracking-[0.2em] mb-3 ${mounted ? "animate-fade-up delay-200" : "opacity-0"}`}>
              {service.tag}
            </span>
            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-4 ${mounted ? "animate-hero-text delay-300" : "opacity-0"}`}>
              {service.name}
            </h1>
            <p className={`text-white/40 text-lg max-w-2xl leading-relaxed ${mounted ? "animate-fade-up delay-500" : "opacity-0"}`}>
              {service.description}
            </p>
          </div>

          {service.specs && (
            <div className={`flex flex-wrap gap-3 ${mounted ? "animate-fade-up delay-600" : "opacity-0"}`}>
              {service.specs.slice(0, 3).map((spec) => (
                <div key={spec.label} className="glass rounded-xl px-4 py-3 text-center min-w-[120px]">
                  <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">{spec.label}</div>
                  <div className="font-bold text-white text-sm">{spec.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SpecsTable({ specs }: { specs: { label: string; value: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {specs.map((spec, i) => (
        <ScrollReveal key={spec.label} delay={i * 0.05}>
          <div className="group bg-white rounded-xl p-4 border border-gray-100 hover:border-[#d4890a]/30 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 uppercase tracking-wider">{spec.label}</span>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4890a]/10 to-[#d4890a]/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4 text-[#d4890a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div className="font-bold text-[#0a0f1c] text-lg mt-1">{spec.value}</div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}

function RelatedProducts({ current }: { current: SubService }) {
  const related = subServices
    .filter((s) => s.categorySlug === current.categorySlug && s.slug !== current.slug)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-block text-[#d4890a] font-bold text-sm uppercase tracking-[0.2em] mb-3">Related Products</span>
            <h2 className="text-3xl md:text-4xl font-black text-[#0a0f1c]">More in {current.category}</h2>
          </div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((product, i) => (
            <ScrollReveal key={product.slug} delay={i * 0.1}>
              <Link href={`/products/${product.slug}`} className="group block">
                <TiltCard>
                  <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 h-full">
                    <div className="relative h-44 bg-gray-50 overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-sm text-[#0a0f1c] group-hover:text-[#d4890a] transition-colors">{product.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">{product.tag}</p>
                    </div>
                  </div>
                </TiltCard>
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

      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4890a]/3 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <ScrollReveal>
                <TiltCard className="rounded-2xl overflow-hidden shadow-2xl">
                  <div className="relative">
                    <img src={service.image} alt={service.name} className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/20 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="glass rounded-full px-4 py-2 text-xs font-bold text-white uppercase tracking-wider">{service.category}</span>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="mt-10">
                  <h2 className="text-2xl font-black text-[#0a0f1c] mb-4">About This Product</h2>
                  <p className="text-gray-500 leading-relaxed text-lg">{service.description}</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="mt-10">
                  <h2 className="text-2xl font-black text-[#0a0f1c] mb-6">Key Features</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((f) => (
                      <div key={f} className="group flex items-start gap-3 bg-gray-50 rounded-xl p-4 hover:bg-[#d4890a]/5 hover:border-[#d4890a]/20 border border-transparent transition-all duration-300">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#d4890a] to-[#a06800] rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-md shadow-[#d4890a]/20">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-600 text-sm leading-relaxed pt-1">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-2">
              <div className="sticky top-28 space-y-6">
                <ScrollReveal>
                  <div className="bg-gradient-to-br from-[#0a0f1c] to-[#111827] rounded-2xl p-6 text-white shadow-2xl">
                    <h3 className="font-bold text-lg mb-4">Get a Quote</h3>
                    <p className="text-white/40 text-sm mb-6">Interested in this product? Contact us for pricing and availability.</p>
                    <Link href="/contact" className="block w-full text-center px-6 py-3.5 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,137,10,0.3)] mb-3">
                      Request Quote
                    </Link>
                    <a href="tel:+96264899800" className="block w-full text-center px-6 py-3.5 border border-white/20 hover:border-[#d4890a]/50 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-300">
                      Call: +962 6 4899 800
                    </a>
                  </div>
                </ScrollReveal>

                {service.specs && service.specs.length > 0 && (
                  <ScrollReveal delay={0.1}>
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                          </svg>
                        </div>
                        <h3 className="font-bold text-[#0a0f1c]">Specifications</h3>
                      </div>
                      <SpecsTable specs={service.specs} />
                    </div>
                  </ScrollReveal>
                )}

                {service.advantages && service.advantages.length > 0 && (
                  <ScrollReveal delay={0.2}>
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <h3 className="font-bold text-[#0a0f1c]">Advantages</h3>
                      </div>
                      <div className="space-y-3">
                        {service.advantages.map((a) => (
                          <div key={a} className="flex items-start gap-3">
                            <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                              <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <span className="text-gray-600 text-sm">{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                )}

                <ScrollReveal delay={0.3}>
                  <Link href="/services" className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-gray-200 hover:border-[#d4890a]/30 rounded-xl font-semibold text-gray-500 hover:text-[#d4890a] transition-all duration-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                    </svg>
                    Back to All Products
                  </Link>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts current={service} />

      <section className="py-20 bg-[#0a0f1c] relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Need This Product?</h2>
            <p className="text-white/40 text-lg mb-8 max-w-xl mx-auto">Our team will help you find the right configuration for your specific needs.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]">
                Contact Us
              </Link>
              <Link href="/services" className="px-8 py-4 border-2 border-white/20 hover:border-[#d4890a]/50 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-500">
                View All Products
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
