"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import ShiftingDropdown from "./ShiftingDropdown";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Products", hasMega: true },
  { href: "/after-sales", label: "After Sales" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const leaveRef = useRef<NodeJS.Timeout | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => { if (leaveRef.current) clearTimeout(leaveRef.current); };
  }, []);

  useEffect(() => { setOpen(false); setProductsOpen(false); setPinned(false); }, [pathname]);

  const cancelClose = () => {
    if (leaveRef.current) clearTimeout(leaveRef.current);
  };
  const scheduleClose = () => {
    if (pinned) return;
    cancelClose();
    leaveRef.current = setTimeout(() => setProductsOpen(false), 350);
  };

  // Esc + outside click
  useEffect(() => {
    if (!productsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setProductsOpen(false); setPinned(false); }
    };
    const onDown = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [productsOpen]);

  const toggleProducts = () => {
    cancelClose();
    setProductsOpen((v) => {
      if (v) setPinned(false);
      else setPinned(true);
      return !v;
    });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-dark shadow-2xl shadow-black/20 py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <img src="/sps-icon.png" alt="SPS Logo" className="h-10 w-auto group-hover:scale-105 transition-transform" />
            <div className="hidden sm:block">
              <span className="font-black text-white text-lg tracking-tight">SPS</span>
              <span className="block text-[9px] text-white/30 uppercase tracking-[0.2em] -mt-0.5">Space Saver International</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) =>
              l.hasMega ? (
                <div
                  key={l.href}
                  ref={productsRef}
                  className="relative"
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    onClick={toggleProducts}
                    aria-expanded={productsOpen}
                    aria-haspopup="true"
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-1 ${
                      productsOpen ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {l.label}
                    <svg className={`w-3 h-3 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {productsOpen && (
                    <div className="absolute left-1/2 top-full z-[70] -translate-x-1/2 pt-4">
                      <ShiftingDropdown onClose={() => { setProductsOpen(false); setPinned(false); }} />
                    </div>
                  )}
                </div>
              ) : (
                <Link key={l.href} href={l.href} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${pathname === l.href ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}>
                  {l.label}
                </Link>
              )
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+96264899800" className="text-xs text-white/40 hover:text-white transition-colors">
              +962 6 4899 800
            </a>
            <Link href="/contact" className="px-5 py-2.5 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-lg text-sm font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,137,10,0.3)]">
              Get Quote
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden w-10 h-10 flex items-center justify-center text-white/60" aria-label="Toggle menu">
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute top-0 right-0 w-80 h-full glass-dark p-8 pt-24 overflow-y-auto animate-slide-left">
            <div className="space-y-1">
              {links.map((l) => (
                <div key={l.href}>
                  <Link href={l.href} className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${pathname === l.href ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}>
                    {l.label}
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-xs text-white/30 uppercase tracking-widest mb-3 font-semibold">Product Categories</p>
              <div className="space-y-1">
                {[
                  { label: "Storage Solutions", href: "/services" },
                  { label: "STILL Forklifts", href: "/services" },
                  { label: "Door Solutions", href: "/services" },
                  { label: "HAULOTTE Platforms", href: "/services" },
                  { label: "Lithium Batteries", href: "/services" },
                  { label: "Pallets & Packaging", href: "/services" },
                ].map((item) => (
                  <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm text-white/40 hover:text-white hover:bg-white/5 transition-all">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-white/10">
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
