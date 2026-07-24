"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";

interface Category {
  label: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  children: { label: string; href: string; desc: string; image?: string }[];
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
      { label: "Shuttle Racking", href: "/products/shuttle-racking/", desc: "High-density semi-automated", image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle.jpg" },
      { label: "Conventional Pallet Racking", href: "/products/conventional-pallet-racking/", desc: "Universal direct access", image: "https://sps-intl.com/wp-content/uploads/2021/05/conventional-pallet-racking-warehouse.jpg" },
      { label: "Drive-in Racking", href: "/products/drive-in-racking/", desc: "Up to 85% space utilization", image: "https://sps-intl.com/wp-content/uploads/2021/05/drive-in-racking-food-industry.jpg" },
      { label: "Pallet Live Storage", href: "/products/pallet-live-storage/", desc: "Gravity-based FIFO/LIFO", image: "https://sps-intl.com/wp-content/uploads/2021/04/live.jpg" },
      { label: "High Bay Racking", href: "/products/high-bay-racking/", desc: "Heights up to 40 meters", image: "https://sps-intl.com/wp-content/uploads/2021/05/high-bay-racking.jpg" },
      { label: "Long Span Shelving", href: "/products/long-span-shelving/", desc: "Manual selection shelving", image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle1111.jpg" },
      { label: "Mezzanine Racking", href: "/products/mezzanine-racking-system/", desc: "Multi-tier workspace", image: "https://sps-intl.com/wp-content/uploads/2021/05/multi.jpg" },
      { label: "Light Shelving", href: "/products/light-shelving/", desc: "Spare parts and archives", image: "https://sps-intl.com/wp-content/uploads/2021/05/live2.jpg" },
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
      { label: "RX 50 Electric 1.0-1.6t", href: "/products/rx-50-10-16t/", desc: "Compact electric forklift", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg" },
      { label: "RX 60 Electric 2.5-3.5t", href: "/products/rx-60-25-35t/", desc: "Heavy duty electric", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg" },
      { label: "RX 60 Electric 3.5-5.0t", href: "/products/rx-60-35-50t/", desc: "Medium-heavy electric", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg" },
      { label: "RX 70 Diesel/LP Gas", href: "/products/rx-70-16-20t/", desc: "1.6 - 8.0t diesel and LP gas", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg" },
      { label: "FM-X Reach Truck", href: "/products/fm-x/", desc: "High lift narrow aisles", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Schubmaststapler_3840x1400.jpg" },
      { label: "FM-X SE Reach Truck", href: "/products/fm-x-se/", desc: "Special edition", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Schubmaststapler_3840x1400.jpg" },
      { label: "OPX Order Pickers", href: "/products/opx-20-25-plus/", desc: "Efficient order picking", image: "https://sps-intl.com/wp-content/uploads/2021/03/OPX_Kommissionierer_Neufahrzeuge_Hauptbuehne.jpg" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks/", desc: "Robust manual transport", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Handhubwagen_3840x1400.jpg" },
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
      { label: "Sectional Doors", href: "/products/sectional-doors/", desc: "Space-saving industrial", image: "https://sps-intl.com/wp-content/uploads/2021/04/operator-industrial-sectional-doors-500x500-1.png" },
      { label: "High Speed Doors", href: "/products/high-speed-doors/", desc: "Fast opening/closing", image: "https://sps-intl.com/wp-content/uploads/2021/04/banner2.jpg" },
      { label: "Rolling Shutters", href: "/products/rolling-shutters/", desc: "Security & protection", image: "https://sps-intl.com/wp-content/uploads/2021/04/99-1.jpg" },
      { label: "Cold Chain Doors", href: "/products/cold-chain-doors/", desc: "Temperature control", image: "https://sps-intl.com/wp-content/uploads/2021/04/999.jpg" },
      { label: "Garage Doors", href: "/products/garage-doors/", desc: "Residential & commercial", image: "https://sps-intl.com/wp-content/uploads/2021/04/33.jpg" },
      { label: "Hinged Doors", href: "/products/hinged-doors/", desc: "Steel, wood, aluminum", image: "https://sps-intl.com/wp-content/uploads/2021/04/industrial2-1.jpg" },
      { label: "Air Curtains", href: "/products/air-curtains/", desc: "HVAC & energy saving", image: "https://sps-intl.com/wp-content/uploads/2022/06/VCST4_CZ_Olomouc_Moritz-Gallery-1.png" },
      { label: "Loading Dock", href: "/products/loading-dock/", desc: "Levellers, shelters, seals", image: "https://sps-intl.com/wp-content/uploads/2021/04/industrial-1.jpg" },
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
      { label: "Compact 8", href: "/products/compact-8/", desc: "8m indoor electric scissor", image: "https://sps-intl.com/wp-content/uploads/2021/07/compact-8.jpg" },
      { label: "Compact 12", href: "/products/compact-12/", desc: "12m electric scissor lift", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-cis.png" },
      { label: "HS15 E PRO", href: "/products/hs15-e-pro/", desc: "15m heavy duty electric", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-cis.png" },
      { label: "HT23 RTJ O", href: "/products/ht23-rtj-o/", desc: "23m telescopic boom", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-tel.png" },
      { label: "HA16 RTJ", href: "/products/ha16-rtj/", desc: "16m articulating boom", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-artr.png" },
      { label: "HLA 16 PX", href: "/products/hla16-px/", desc: "Self-propelled boom", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-artr.png" },
      { label: "Star 6", href: "/products/star-6/", desc: "Compact vertical mast", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-mat.png" },
      { label: "Quick Up 8", href: "/products/quick-up-8/", desc: "Push-around platform", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-cis.png" },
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
  const activeCat = activeIndex !== null ? categories[activeIndex] : null;

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => onClose(), 250);
  }, [onClose]);

  useEffect(() => {
    const t = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <>
      {/* Full screen backdrop */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-250 ${
          isClosing ? "opacity-0" : "opacity-100"
        } bg-black/20`}
        onClick={handleClose}
      />

      {/* Mega menu container - full width bar below navbar */}
      <div className="fixed top-[72px] left-0 right-0 z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-auto">
          <div
            className={`transition-all duration-300 ease-out ${
              isClosing
                ? "opacity-0 -translate-y-4 scale-[0.98]"
                : isVisible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 -translate-y-4 scale-[0.98]"
            }`}
          >
            <div className="bg-white rounded-2xl shadow-2xl shadow-black/20 border border-gray-100 flex overflow-hidden" style={{ minHeight: '440px' }}>
              {/* Left sidebar - categories */}
              <div className="w-[260px] shrink-0 bg-gray-50 border-r border-gray-100">
                <div className="p-3">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 py-2">Categories</div>
                  {categories.map((cat, i) => (
                    <button
                      key={cat.label}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={`w-full text-left px-3 py-3 flex items-center gap-3 rounded-xl transition-all duration-150 mb-0.5 ${
                        activeIndex === i
                          ? "bg-white text-gray-900 shadow-sm shadow-black/5 ring-1 ring-black/5"
                          : "text-gray-600 hover:bg-white/60 hover:text-gray-900"
                      }`}
                    >
                      <span
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: activeIndex === i ? cat.color + "18" : cat.color + "08",
                          color: cat.color,
                        }}
                      >
                        {cat.icon}
                      </span>
                      <span className="text-[13px] font-semibold flex-1">{cat.label}</span>
                      <svg className="w-4 h-4 shrink-0 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right content - product grid */}
              <div className="flex-1 bg-white">
                {activeCat && (
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="text-base font-bold text-gray-900">{activeCat.label}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">{activeCat.children.length} products available</p>
                      </div>
                      <Link
                        href={activeCat.href}
                        onClick={handleClose}
                        className="text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                        style={{ color: activeCat.color, backgroundColor: activeCat.color + "12" }}
                      >
                        View All →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {activeCat.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={handleClose}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-150 group border border-transparent hover:border-gray-100"
                        >
                          {child.image ? (
                            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                              <img
                                src={child.image}
                                alt={child.label}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                              />
                            </div>
                          ) : (
                            <div
                              className="w-14 h-14 rounded-lg shrink-0 flex items-center justify-center"
                              style={{ backgroundColor: activeCat.color + "10" }}
                            >
                              <svg className="w-6 h-6" style={{ color: activeCat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                              </svg>
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-semibold text-gray-800 group-hover:text-gray-950 leading-tight">
                              {child.label}
                            </div>
                            <div className="text-[11px] text-gray-400 mt-0.5 leading-tight">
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
        </div>
      </div>
    </>
  );
}
