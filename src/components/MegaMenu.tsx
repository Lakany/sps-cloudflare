"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

interface MegaMenuItem {
  label: string;
  href: string;
  children?: { label: string; href: string; image?: string; desc?: string }[];
}

const menuData: MegaMenuItem[] = [
  {
    label: "Storage Solutions",
    href: "/services",
    children: [
      { label: "Shuttle Racking", href: "/products/shuttle-racking", desc: "High-density semi-automated storage" },
      { label: "Conventional Pallet Racking", href: "/products/conventional-pallet-racking", desc: "Universal direct access system" },
      { label: "Drive-in Racking", href: "/products/drive-in-racking", desc: "Up to 85% space utilization" },
      { label: "Pallet Live Storage", href: "/products/pallet-live-storage", desc: "Gravity-based FIFO/LIFO" },
      { label: "High Bay Racking", href: "/products/high-bay-racking", desc: "Heights up to 40 meters" },
      { label: "Long Span Shelving", href: "/products/long-span-shelving", desc: "Manual selection shelving" },
      { label: "Mezzanine Racking", href: "/products/mezzanine-racking-system", desc: "Multi-tier workspace" },
    ],
  },
  {
    label: "STILL Forklifts",
    href: "/services",
    children: [
      { label: "Electric Forklifts", href: "/products/electric-forklift-trucks", image: "https://sps-intl.com/wp-content/uploads/2021/03/electric_folklift_truck_rx50-2.png", desc: "RX 20, RX 50, RX 60 series" },
      { label: "Diesel & LP Gas Forklifts", href: "/products/diesel-gas-forklift-trucks", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg", desc: "RX 70 series 1.6 – 8.0t" },
      { label: "Reach Trucks", href: "/products/reach-trucks", image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Schubmaststapler_3840x1400.jpg", desc: "FM-X, FM-X SE, FM 4w" },
      { label: "Order Pickers", href: "/products/order-pickers", image: "https://sps-intl.com/wp-content/uploads/2021/03/OPX_Kommissionierer_Neufahrzeuge_Hauptbuehne.jpg", desc: "OPX series + iGo neo" },
      { label: "High Lift Pallet Trucks", href: "/products/high-lift-pallet-trucks", desc: "ECV, EXV, FXV series" },
      { label: "Low Lift Pallet Trucks", href: "/products/low-lift-pallet-trucks", desc: "ECU, EXU, FXH series" },
      { label: "Platform Trucks & Tractors", href: "/products/platform-trucks-tractors", desc: "LTX, R series" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks", desc: "HPS / HPT series" },
    ],
  },
  {
    label: "Door Solutions",
    href: "/services",
    children: [
      { label: "Sectional Doors", href: "/products/sectional-doors", desc: "Space-saving industrial doors" },
      { label: "High Speed Doors", href: "/products/high-speed-doors", desc: "Fast opening/closing" },
      { label: "Rolling Shutters", href: "/products/rolling-shutters", desc: "Security & protection" },
      { label: "Cold Chain Doors", href: "/products/cold-chain-doors", desc: "Temperature control" },
      { label: "Garage Doors", href: "/products/garage-doors", desc: "Residential & commercial" },
      { label: "Hinged Doors", href: "/products/hinged-doors", desc: "Steel, wood, aluminum" },
      { label: "Air Curtains", href: "/products/air-curtains", desc: "HVAC & energy saving" },
      { label: "Loading Dock", href: "/products/loading-dock", desc: "Levellers, shelters, seals" },
    ],
  },
  {
    label: "HAULOTTE Platforms",
    href: "/services",
    children: [
      { label: "Electric Scissor Lifts", href: "/products/scissor-lifts", image: "https://sps-intl.com/wp-content/uploads/2021/07/compact-8.jpg", desc: "Compact 8 to HS18 E PRO" },
      { label: "Diesel Scissor Lifts", href: "/products/compact-10-dx", desc: "Compact 10/12 DX" },
      { label: "Telescopic Booms", href: "/products/telescopic-booms", image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-tel.png", desc: "HT16 to HT43 RTJ Pro" },
      { label: "Articulating Booms", href: "/products/ha16-rtj", desc: "HA16 to HA41 RTJ Pro" },
      { label: "Self-Propelled Booms", href: "/products/hla16-px", desc: "HLA 16/19 PX" },
      { label: "Telehandlers", href: "/products/htl-3207", desc: "HTL 3207 to 4017" },
      { label: "Vertical Masts", href: "/products/star-6", desc: "Star 6, 8, 10" },
      { label: "Push Arounds", href: "/products/quick-up-8", desc: "Quick Up 8, 12" },
    ],
  },
  {
    label: "More Products",
    href: "/services",
    children: [
      { label: "Lithium Ion Batteries", href: "/products/forklift-batteries", desc: "EIKTO forklift batteries" },
      { label: "Plastic Pallets", href: "/products/plastic-pallets", desc: "CS3, EURO H1, D1, CR3, H3" },
      { label: "Stretch Wrapping", href: "/products/stretch-wrapping-machines", desc: "Atlanta Stretch machines" },
      { label: "Cleaning Machines", href: "/services", desc: "Scrubbers, sweepers, vacuums" },
    ],
  },
];

export default function MegaMenu({ onClose }: { onClose: () => void }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveIndex(null), 200);
  };

  return (
    <div
      ref={menuRef}
      onMouseLeave={handleMouseLeave}
      className="absolute top-full left-0 right-0 bg-white backdrop-blur-xl border-t border-gray-200 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.3)] z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex">
          {/* Left nav */}
          <div className="w-56 py-6 border-r border-gray-100">
            {menuData.map((item, i) => (
              <button
                key={item.label}
                onMouseEnter={() => handleMouseEnter(i)}
                className={`w-full text-left px-5 py-3 text-sm font-semibold transition-all duration-200 flex items-center justify-between group ${
                  activeIndex === i
                    ? "text-[#d4890a] bg-[#d4890a]/5"
                    : "text-gray-700 hover:text-[#d4890a] hover:bg-gray-50"
                }`}
              >
                {item.label}
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    activeIndex === i ? "rotate-90 text-[#d4890a]" : "text-gray-300"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>

          {/* Right content */}
          <div className="flex-1 py-6 px-8 min-h-[400px]">
            {activeIndex !== null && menuData[activeIndex] && (
              <div className="animate-fade-in">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
                  {menuData[activeIndex].label}
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {menuData[activeIndex].children?.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={onClose}
                      className="group flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200"
                    >
                      {child.image && (
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                          <img
                            src={child.image}
                            alt={child.label}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-900 group-hover:text-[#d4890a] transition-colors">
                          {child.label}
                        </div>
                        {child.desc && (
                          <div className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                            {child.desc}
                          </div>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link
                    href={menuData[activeIndex].href}
                    onClick={onClose}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#d4890a] hover:text-[#a06800] transition-colors"
                  >
                    View All {menuData[activeIndex].label}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
