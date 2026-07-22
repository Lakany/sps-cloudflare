import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0f1c] relative overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-10" />
      <div className="relative">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-[#d4890a] to-[#a06800] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4890a]/20">
                  <span className="text-white font-black text-lg">S</span>
                </div>
                <div>
                  <span className="font-black text-white text-lg">SPS</span>
                  <span className="block text-[9px] text-white/30 uppercase tracking-[0.2em] -mt-0.5">Space Saver International</span>
                </div>
              </Link>
              <p className="text-sm text-white/30 leading-relaxed mb-5">
                We are a warehouse total solution provider. We help our customers realize their target with the lowest downtime and the lowest conflict between various solutions.
              </p>
              <div className="flex gap-3">
                {[
                  { href: "https://www.facebook.com/sps.int", label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                  { href: "https://www.linkedin.com/company/sps-intl/", label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 110 4 2 2 0 010-4z" },
                  { href: "https://www.youtube.com/channel/UCtrLYGglBnb7a2wvAnZ-w8A", label: "YouTube", path: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z M9.75 15.02V8.48l5.75 3.27-5.75 3.27z" },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/5 hover:bg-[#d4890a]/20 rounded-lg flex items-center justify-center transition-colors group">
                    <svg className="w-4 h-4 text-white/30 group-hover:text-[#d4890a] transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-5 text-[#d4890a]">Products</h3>
              <ul className="space-y-3 text-sm text-white/30">
                {["Storage Solutions", "STILL Forklifts", "Door Solutions", "HAULOTTE Platforms", "Lithium Batteries", "Pallets & Packaging"].map((p) => (
                  <li key={p}><Link href="/services" className="hover:text-white transition-colors">{p}</Link></li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-5 text-[#d4890a]">Company</h3>
              <ul className="space-y-3 text-sm text-white/30">
                {[
                  { label: "About Us", href: "/about" },
                  { label: "After Sales Services", href: "/after-sales" },
                  { label: "Contact", href: "/contact" },
                ].map((l) => (
                  <li key={l.label}><Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-5 text-[#d4890a]">Contact</h3>
              <ul className="space-y-4 text-sm text-white/30">
                <li className="flex items-start gap-3">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#d4890a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  3 Tudmor St. Marka Ash Shamaliyya, Amman 11947, Jordan
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#d4890a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +962 6 4899 800
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#d4890a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@sps-intl.com
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#d4890a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Sat - Thu: 9:00 AM - 5:00 PM
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/20">SPS Space Saver International. All Rights Reserved.</p>
            <p className="text-xs text-white/20">Warehouse Total Solution Provider</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
