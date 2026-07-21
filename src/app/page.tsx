import Link from "next/link";

const stats = [
  { value: "2004", label: "Founded" },
  { value: "200+", label: "Employees" },
  { value: "500+", label: "Projects Delivered" },
  { value: "20+", label: "Years Experience" },
];

const services = [
  {
    title: "Racking & Storage",
    desc: "Heavy-duty racking systems, pallet racking, mezzanine floors, and custom storage solutions designed for maximum space efficiency.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Material Handling",
    desc: "Complete material handling solutions including conveyors, lift tables, and automated systems for streamlined warehouse operations.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
  },
  {
    title: "Forklift Trucks",
    desc: "Authorized dealer for STILL forklifts — electric, diesel, and LPG models from 1.5 to 16 tons with full after-sales service.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
  },
  {
    title: "Industrial Doors",
    desc: "High-speed roller doors, sectional overhead doors, fire-rated doors, and loading dock equipment for commercial and industrial facilities.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#2a5298] to-[#1e3a5f] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,0.05) 50px, rgba(255,255,255,0.05) 51px), repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.05) 50px, rgba(255,255,255,0.05) 51px)"
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="text-[#f57c00] font-semibold text-sm uppercase tracking-widest mb-4">Since 2004</p>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              Warehousing Solutions <br />
              <span className="text-[#f57c00]">&</span> Advanced Storage
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Jordan&apos;s leading provider of racking systems, material handling equipment, forklift trucks,
              and industrial doors. From design to installation and after-sales service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="px-8 py-3.5 bg-[#f57c00] hover:bg-[#ff9800] rounded-lg font-semibold text-center transition-colors"
              >
                Our Services
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 border-2 border-white/30 hover:border-white/60 rounded-lg font-semibold text-center transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-[#1e3a5f]">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#f57c00] font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-black text-[#1e3a5f] mb-6">
                Trusted Since 2004
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Space Saver International was established with a vision for the future of industrial and commercial
                projects. We became one of the main solutions providers for racking, advanced storage solutions,
                material handling, forklift trucks, and all types of steel and wooden doors.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Operating from Marka, Amman, we serve clients across Jordan and neighboring countries with
                unchallenged dedication to quality, competitive pricing, and comprehensive after-sales service.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#1e3a5f] font-semibold hover:text-[#f57c00] transition-colors"
              >
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2a5298] rounded-2xl p-8 text-white">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#f57c00] rounded-lg p-2 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Quality Guaranteed</h3>
                    <p className="text-sm text-gray-300">Premium products from world-class manufacturers</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#f57c00] rounded-lg p-2 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Full Service</h3>
                    <p className="text-sm text-gray-300">Design, supply, installation, and maintenance</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#f57c00] rounded-lg p-2 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Regional Coverage</h3>
                    <p className="text-sm text-gray-300">Serving Jordan and the entire Middle East</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#f57c00] font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#1e3a5f]">Our Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group p-6 rounded-xl border border-gray-200 hover:border-[#f57c00] hover:shadow-lg transition-all"
              >
                <div className="text-[#1e3a5f] group-hover:text-[#f57c00] transition-colors mb-4">{s.icon}</div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1e3a5f] hover:bg-[#2a5298] text-white rounded-lg font-semibold transition-colors"
            >
              View All Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f57c00] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to Optimize Your Warehouse?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Get in touch with our team for a free consultation and customized warehousing solution.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 bg-[#1e3a5f] hover:bg-[#162d4a] text-white rounded-lg font-semibold transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
