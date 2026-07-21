import Link from "next/link";

const services = [
  {
    id: "racking",
    title: "Racking & Storage Solutions",
    desc: "Comprehensive range of industrial racking systems designed to maximize your warehouse space and operational efficiency.",
    features: [
      "Selective Pallet Racking",
      "Drive-In / Drive-Through Racking",
      "Push-Back Racking",
      "Cantilever Racking",
      "Mezzanine Floors",
      "Multi-Tier Racking",
      "Custom Storage Solutions",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    id: "handling",
    title: "Material Handling Equipment",
    desc: "Complete range of material handling solutions to streamline your warehouse and production operations.",
    features: [
      "Conveyor Systems",
      "Scissor Lift Tables",
      "Pallet Jacks & Stackers",
      "Dock Levelers",
      "Warehouse Trolleys",
      "Custom Handling Solutions",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    id: "forklifts",
    title: "Forklift Trucks",
    desc: "Authorized dealer for STILL forklifts — the world leader in material handling. Full range of electric, diesel, and LPG models.",
    features: [
      "Electric Forklifts (1.5 - 8 tons)",
      "Diesel Forklifts (2 - 16 tons)",
      "LPG Forklifts",
      "Reach Trucks",
      "Pallet Trucks",
      "Order Pickers",
      "Full After-Sales Service & Spare Parts",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    id: "doors",
    title: "Industrial Doors",
    desc: "High-performance doors and loading dock solutions for commercial and industrial facilities.",
    features: [
      "High-Speed Roller Doors",
      "Sectional Overhead Doors",
      "Fire-Rated Doors",
      "Loading Dock Equipment",
      "Dock Shelters & Seals",
      "Automatic Door Systems",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#f57c00] font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</p>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Our Services</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Complete warehousing solutions from design and supply to installation and after-sales service.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {services.map((s, i) => (
            <div
              key={s.id}
              id={s.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="text-[#1e3a5f] mb-4">{s.icon}</div>
                <h2 className="text-2xl md:text-3xl font-black text-[#1e3a5f] mb-4">{s.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-[#f57c00] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="aspect-[4/3] bg-gradient-to-br from-[#1e3a5f]/10 to-[#f57c00]/10 rounded-xl flex items-center justify-center">
                  <div className="text-[#1e3a5f]/30">{s.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1e3a5f] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Our engineering team designs tailored warehousing solutions to fit your specific requirements.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 bg-[#f57c00] hover:bg-[#ff9800] text-white rounded-lg font-semibold transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
