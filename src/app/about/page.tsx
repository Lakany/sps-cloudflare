export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#2a5298] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#f57c00] font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-black">Space Saver International</h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-black text-[#1e3a5f] mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Space Saver International (SPS) was established in 2004 in Marka, Amman, Jordan. From the beginning,
                we had a vision for the future of industrial and commercial projects, combining modern ideas with
                up-to-date standards.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Over the past two decades, we have grown from a small local supplier into one of the region&apos;s
                leading solutions providers for warehousing and industrial equipment. Our commitment to quality,
                innovation, and customer satisfaction has earned us the trust of major clients across Jordan and
                neighboring countries.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, with over 200 employees and a comprehensive product range, SPS continues to set the standard
                for warehousing solutions in the Middle East.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#1e3a5f] mb-2">Our Mission</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  To provide innovative, high-quality warehousing and material handling solutions that maximize
                  space efficiency and operational productivity for our clients.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#1e3a5f] mb-2">Our Vision</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  To be the leading provider of integrated warehousing solutions in the Middle East, recognized
                  for quality, reliability, and customer-centric service.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="font-bold text-[#1e3a5f] mb-2">Our Values</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Quality, integrity, innovation, and customer satisfaction. We believe in building long-term
                  relationships through consistent delivery and after-sales excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#1e3a5f] text-center mb-14">Our Journey</h2>
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { year: "2004", title: "Founded", desc: "SPS established in Marka, Amman with a vision for modern warehousing solutions." },
              { year: "2010", title: "Regional Expansion", desc: "Expanded operations to serve clients across Jordan and neighboring countries." },
              { year: "2015", title: "STILL Partnership", desc: "Became authorized dealer for STILL forklift trucks, adding world-class material handling equipment." },
              { year: "2020", title: "Digital Transformation", desc: "Adopted modern project management and ERP systems for streamlined operations." },
              { year: "2024", title: "20 Years Strong", desc: "Celebrated two decades of excellence with 200+ employees and 500+ completed projects." },
            ].map((item, i) => (
              <div key={item.year} className="flex gap-6 items-start">
                <div className="shrink-0 w-16 text-right">
                  <span className="text-sm font-bold text-[#f57c00]">{item.year}</span>
                </div>
                <div className="relative">
                  <div className="absolute left-0 top-1.5 w-3 h-3 bg-[#1e3a5f] rounded-full -translate-x-[23px]" />
                  {i < 4 && <div className="absolute left-0 top-4 w-px h-full bg-gray-300 -translate-x-[17px]" />}
                  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-[#1e3a5f] mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#1e3a5f] text-center mb-14">Why Choose SPS</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Team",
                desc: "13+ skilled professionals with deep expertise in warehousing design, engineering, and project management.",
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
              },
              {
                title: "Quality Products",
                desc: "Partnerships with world-class manufacturers like STILL, delivering equipment built to last.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "After-Sales Service",
                desc: "Comprehensive maintenance, spare parts, and technical support throughout the product lifecycle.",
                icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1e3a5f]/10 rounded-2xl mb-5">
                  <svg className="w-7 h-7 text-[#1e3a5f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
