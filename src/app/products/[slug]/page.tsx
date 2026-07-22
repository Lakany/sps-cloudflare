import { subServices, getSubServiceBySlug } from "@/lib/services-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export function generateStaticParams() {
  return subServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getSubServiceBySlug(slug);
  if (!service) return { title: "Not Found" };
  return {
    title: `${service.name} | SPS International`,
    description: service.description.substring(0, 160),
  };
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getSubServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#0a0f1c] overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#d4890a]/5 rounded-full blur-[150px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/30 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/services" className="hover:text-white transition-colors">Products</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-white/50">{service.category}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-[#d4890a]">{service.name}</span>
          </nav>

          <span className="inline-block text-[#d4890a] font-bold text-xs uppercase tracking-[0.2em] mb-3">{service.tag}</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">{service.name}</h1>
          <p className="text-white/40 text-lg max-w-3xl">{service.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={service.image} alt={service.name} className="w-full h-[400px] lg:h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/30 to-transparent" />
            </div>

            {/* Details */}
            <div>
              <h2 className="text-2xl font-black text-[#0a0f1c] mb-6">Key Features</h2>
              <div className="space-y-3 mb-10">
                {service.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-[#d4890a] to-[#a06800] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-600">{f}</span>
                  </div>
                ))}
              </div>

              {service.advantages && service.advantages.length > 0 && (
                <>
                  <h2 className="text-2xl font-black text-[#0a0f1c] mb-6">Advantages</h2>
                  <div className="space-y-3 mb-10">
                    {service.advantages.map((a) => (
                      <div key={a} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <span className="text-gray-600">{a}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {service.specs && service.specs.length > 0 && (
                <>
                  <h2 className="text-2xl font-black text-[#0a0f1c] mb-6">Specifications</h2>
                  <div className="grid grid-cols-2 gap-3 mb-10">
                    {service.specs.map((s) => (
                      <div key={s.label} className="bg-gray-50 rounded-xl p-4">
                        <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">{s.label}</div>
                        <div className="font-bold text-[#0a0f1c]">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="px-6 py-3 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,137,10,0.3)]">
                  Request Quote
                </Link>
                <Link href="/services" className="px-6 py-3 border-2 border-[#0a0f1c]/10 hover:border-[#d4890a]/30 rounded-xl font-bold text-[#0a0f1c]/60 hover:text-[#0a0f1c] transition-all duration-500">
                  View All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
