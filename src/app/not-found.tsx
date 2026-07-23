"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0a0f1c] overflow-hidden">
      {/* Animated grid */}
      <div className="absolute inset-0 hero-grid-animated opacity-30" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#d4890a]/8 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px]" />

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle bg-[#d4890a]"
          style={{
            left: `${(i * 5.3) % 100}%`,
            top: `${(i * 7.7) % 100}%`,
            width: `${(i % 3) + 1}px`,
            height: `${(i % 3) + 1}px`,
            opacity: ((i % 5) * 0.05) + 0.1,
            animationDuration: `${8 + (i % 8)}s`,
            animationDelay: `${(i % 5) * 0.4}s`,
          }}
        />
      ))}

      {/* Morphing shapes */}
      <div className="absolute top-20 right-20 w-48 h-48 border border-[#d4890a]/10 animate-morph hidden lg:block" />
      <div className="absolute bottom-32 left-10 w-32 h-32 border border-blue-400/10 animate-morph delay-1000 hidden lg:block" />

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        {/* 404 Number */}
        <div className={`mb-8 ${mounted ? "animate-hero-text delay-200" : "opacity-0"}`}>
          <span className="text-[120px] sm:text-[180px] md:text-[220px] font-black leading-none text-gradient select-none">
            404
          </span>
        </div>

        {/* Glitch text */}
        <h1 className={`text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 ${mounted ? "animate-fade-up delay-400" : "opacity-0"}`}>
          Page Not Found
        </h1>

        <p className={`text-white/40 text-lg mb-10 leading-relaxed ${mounted ? "animate-fade-up delay-500" : "opacity-0"}`}>
          The page you are looking for does not exist or has been moved. Let us help you find your way back.
        </p>

        {/* Navigation cards */}
        <div className={`grid sm:grid-cols-2 gap-4 mb-10 ${mounted ? "animate-fade-up delay-600" : "opacity-0"}`}>
          <Link href="/" className="group glass-card rounded-2xl p-6 text-left hover:border-[#d4890a]/30 transition-all duration-500">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4890a] to-[#a06800] flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h3 className="font-bold text-white mb-1">Home</h3>
            <p className="text-xs text-white/30">Back to the homepage</p>
          </Link>

          <Link href="/services" className="group glass-card rounded-2xl p-6 text-left hover:border-[#d4890a]/30 transition-all duration-500">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="font-bold text-white mb-1">Products</h3>
            <p className="text-xs text-white/30">Browse our full catalog</p>
          </Link>

          <Link href="/about" className="group glass-card rounded-2xl p-6 text-left hover:border-[#d4890a]/30 transition-all duration-500">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-white mb-1">About Us</h3>
            <p className="text-xs text-white/30">Learn about SPS International</p>
          </Link>

          <Link href="/contact" className="group glass-card rounded-2xl p-6 text-left hover:border-[#d4890a]/30 transition-all duration-500">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-white mb-1">Contact</h3>
            <p className="text-xs text-white/30">Get in touch with us</p>
          </Link>
        </div>

        {/* CTA */}
        <div className={`flex flex-wrap justify-center gap-4 ${mounted ? "animate-fade-up delay-700" : "opacity-0"}`}>
          <Link
            href="/"
            className="group px-8 py-4 bg-gradient-to-r from-[#d4890a] to-[#a06800] text-white rounded-xl font-bold text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,137,10,0.3)]"
          >
            <span className="flex items-center gap-3">
              Go Home
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
          <a
            href="tel:+96264899800"
            className="px-8 py-4 border-2 border-white/20 hover:border-[#d4890a]/50 rounded-xl font-bold text-white/60 hover:text-white transition-all duration-500"
          >
            Call: +962 6 4899 800
          </a>
        </div>

        {/* Helpful links */}
        <div className={`mt-12 ${mounted ? "animate-fade-up delay-800" : "opacity-0"}`}>
          <p className="text-xs text-white/20 uppercase tracking-widest mb-3">Quick Links</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/services" className="text-white/30 hover:text-[#d4890a] transition-colors">Storage Solutions</Link>
            <span className="text-white/10">|</span>
            <Link href="/services" className="text-white/30 hover:text-[#d4890a] transition-colors">STILL Forklifts</Link>
            <span className="text-white/10">|</span>
            <Link href="/services" className="text-white/30 hover:text-[#d4890a] transition-colors">Door Solutions</Link>
            <span className="text-white/10">|</span>
            <Link href="/services" className="text-white/30 hover:text-[#d4890a] transition-colors">HAULOTTE Platforms</Link>
            <span className="text-white/10">|</span>
            <Link href="/after-sales" className="text-white/30 hover:text-[#d4890a] transition-colors">After Sales</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
