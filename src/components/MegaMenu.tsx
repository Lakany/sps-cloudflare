"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";

interface Category {
  label: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  children: { label: string; href: string; desc: string }[];
}

const categories: Category[] = [
  {
    label: "Storage Solutions",
    href: "/services",
    color: "#3b82f6",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    children: [
      { label: "Shuttle Racking", href: "/products/shuttle-racking/", desc: "High-density semi-automated storage" },
      { label: "Conventional Pallet Racking", href: "/products/conventional-pallet-racking/", desc: "Universal direct access system" },
      { label: "Drive-in Racking", href: "/products/drive-in-racking/", desc: "Up to 85% space utilization" },
      { label: "Pallet Live Storage", href: "/products/pallet-live-storage/", desc: "Gravity-based FIFO/LIFO" },
      { label: "High Bay Racking", href: "/products/high-bay-racking/", desc: "Heights up to 40 meters" },
      { label: "Long Span Shelving", href: "/products/long-span-shelving/", desc: "Manual selection shelving" },
      { label: "Mezzanine Racking", href: "/products/mezzanine-racking-system/", desc: "Multi-tier workspace" },
      { label: "Light Shelving", href: "/products/light-shelving/", desc: "Spare parts and archives" },
    ],
  },
  {
    label: "STILL Forklifts",
    href: "/services",
    color: "#d4890a",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1" />
      </svg>
    ),
    children: [
      { label: "RX 50 Electric", href: "/products/rx-50-10-16t/", desc: "1.0 - 1.6t compact electric" },
      { label: "RX 60 Electric 2.5-3.5t", href: "/products/rx-60-25-35t/", desc: "Heavy duty electric forklift" },
      { label: "RX 60 Electric 3.5-5.0t", href: "/products/rx-60-35-50t/", desc: "3.5 - 5.0t electric" },
      { label: "RX 70 Diesel/LP Gas", href: "/products/rx-70-16-20t/", desc: "1.6 - 8.0t diesel and LP gas" },
      { label: "FM-X Reach Truck", href: "/products/fm-x/", desc: "High lift heights narrow aisles" },
      { label: "FM-X SE Reach Truck", href: "/products/fm-x-se/", desc: "Special edition reach truck" },
      { label: "OPX Order Pickers", href: "/products/opx-20-25-plus/", desc: "Efficient order picking" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks/", desc: "Robust manual pallet transport" },
    ],
  },
  {
    label: "Door Solutions",
    href: "/services",
    color: "#8b5cf6",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    children: [
      { label: "Sectional Doors", href: "/products/sectional-doors/", desc: "Space-saving industrial doors" },
      { label: "High Speed Doors", href: "/products/high-speed-doors/", desc: "Fast opening/closing" },
      { label: "Rolling Shutters", href: "/products/rolling-shutters/", desc: "Security & protection" },
      { label: "Cold Chain Doors", href: "/products/cold-chain-doors/", desc: "Temperature control" },
      { label: "Garage Doors", href: "/products/garage-doors/", desc: "Residential & commercial" },
      { label: "Hinged Doors", href: "/products/hinged-doors/", desc: "Steel, wood, aluminum" },
      { label: "Air Curtains", href: "/products/air-curtains/", desc: "HVAC & energy saving" },
      { label: "Loading Dock", href: "/products/loading-dock/", desc: "Levellers, shelters, seals" },
    ],
  },
  {
    label: "HAULOTTE Platforms",
    href: "/services",
    color: "#10b981",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" />
      </svg>
    ),
    children: [
      { label: "Compact 8", href: "/products/compact-8/", desc: "8m indoor electric scissor" },
      { label: "Compact 12", href: "/products/compact-12/", desc: "12m electric scissor lift" },
      { label: "HS15 E PRO", href: "/products/hs15-e-pro/", desc: "15m heavy duty electric" },
      { label: "HT23 RTJ O", href: "/products/ht23-rtj-o/", desc: "23m telescopic boom" },
      { label: "HA16 RTJ", href: "/products/ha16-rtj/", desc: "16m articulating boom" },
      { label: "HLA 16 PX", href: "/products/hla16-px/", desc: "Self-propelled boom" },
      { label: "Star 6", href: "/products/star-6/", desc: "Compact vertical mast" },
      { label: "Quick Up 8", href: "/products/quick-up-8/", desc: "Push-around platform" },
    ],
  },
  {
    label: "More Products",
    href: "/services",
    color: "#ef4444",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    children: [
      { label: "Lithium Ion Batteries", href: "/products/forklift-batteries/", desc: "EIKTO forklift batteries" },
      { label: "Plastic Pallets", href: "/products/plastic-pallets/", desc: "CS3, EURO H1, D1" },
      { label: "Stretch Wrapping", href: "/products/stretch-wrapping-machines/", desc: "Atlanta Stretch machines" },
      { label: "Scrubber Dryers", href: "/products/scrubber-dryers/", desc: "Cleaning machines" },
    ],
  },
];

interface MegaMenuProps {
  onClose: () => void;
}

export default function MegaMenu({ onClose }: MegaMenuProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const panelTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const activeCat = activeIndex !== null ? categories[activeIndex] : null;

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => onClose(), 280);
  }, [onClose]);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  useEffect(() => {
    return () => {
      if (panelTimeoutRef.current) clearTimeout(panelTimeoutRef.current);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const handleCatMouseEnter = (i: number) => {
    if (panelTimeoutRef.current) clearTimeout(panelTimeoutRef.current);
    setActiveIndex(i);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 ${
          isClosing ? "opacity-0" : "opacity-100"
        } bg-black/15 backdrop-blur-[2px]`}
        onClick={handleClose}
      />

      {/* Menu panel */}
      <div
        className={`absolute top-full left-1/2 w-full max-w-5xl z-50 pt-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${
          isClosing
            ? "opacity-0 -translate-y-2 scale-[0.98]"
            : isVisible
            ? "opacity-100 translate-y-0 scale-100 -translate-x-1/2"
            : "opacity-0 -translate-y-2 scale-[0.98] -translate-x-1/2"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl shadow-black/15 border border-gray-100/80 overflow-hidden flex min-h-[420px]">
          {/* Left categories */}
          <div className="w-[280px] shrink-0 bg-gray-50/60 border-r border-gray-100 py-2">
            {categories.map((cat, i) => (
              <button
                key={cat.label}
                onMouseEnter={() => handleCatMouseEnter(i)}
                className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-all duration-200 ${
                  activeIndex === i
                    ? "bg-white text-gray-900 shadow-sm shadow-black/5"
                    : "text-gray-600 hover:bg-white/50 hover:text-gray-900"
                }`}
              >
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200"
                  style={{
                    backgroundColor: activeIndex === i ? cat.color + "18" : cat.color + "08",
                    color: cat.color,
                    transform: activeIndex === i ? "scale(1.05)" : "scale(1)",
                  }}
                >
                  {cat.icon}
                </span>
                <span className="text-sm font-semibold whitespace-nowrap">{cat.label}</span>
                <svg className="w-4 h-4 ml-auto shrink-0 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>

          {/* Right content */}
          <div className="flex-1 p-6 overflow-hidden">
            {activeCat && (
              <div key={activeCat.label} className="animate-mega-panel">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{activeCat.label}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{activeCat.children.length} products available</p>
                  </div>
                  <Link
                    href={activeCat.href}
                    onClick={handleClose}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    style={{ color: activeCat.color, backgroundColor: activeCat.color + "12" }}
                  >
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {activeCat.children.map((child, idx) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={handleClose}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group mega-item"
                      style={{ animationDelay: `${idx * 30}ms` }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5 transition-transform duration-200 group-hover:scale-110"
                        style={{ backgroundColor: activeCat.color + "10" }}
                      >
                        <svg className="w-3.5 h-3.5" style={{ color: activeCat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-gray-800 group-hover:text-gray-950 leading-snug">
                          {child.label}
                        </div>
                        <div className="text-xs text-gray-400 mt-0.5 leading-snug">
                          {child.desc}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
