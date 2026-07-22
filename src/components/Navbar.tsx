"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Products" },
  { href: "/after-sales", label: "After Sales" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-dark shadow-2xl shadow-black/20 py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-[#d4890a] to-[#a06800] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4890a]/20 group-hover:shadow-[#d4890a]/40 transition-shadow">
                <span className="text-white font-black text-lg">S</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="font-black text-white text-lg tracking-tight">SPS</span>
              <span className="block text-[9px] text-white/30 uppercase tracking-[0.2em] -mt-0.5">Space Saver International</span>
            </div>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${pathname === l.href ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+96264899800" className="text-xs text-white/40 hover:text-white transition-colors">
              +962 6 4899 800
            </a>
            <Link href="/contact" className="px-5 py-2.5 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-lg text-sm font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,137,10,0.3)]">
              Get Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden w-10 h-10 flex items-center justify-center text-white/60">
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute top-0 right-0 w-72 h-full glass-dark p-8 pt-24 animate-slide-left">
            <div className="space-y-2">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${pathname === l.href ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <a href="tel:+96264899800" className="block text-sm text-white/40 mb-3">+962 6 4899 800</a>
              <Link href="/contact" className="block text-center px-5 py-3 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold">
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
