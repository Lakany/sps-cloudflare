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
      { label: "RX 50 Electric", href: "/products/rx-50-10-16t", desc: "1.0 – 1.6t compact electric" },
      { label: "RX 60 Electric 2.5-3.5t", href: "/products/rx-60-25-35t", desc: "Heavy duty electric forklift" },
      { label: "RX 60 Electric 3.5-5.0t", href: "/products/rx-60-35-50t", desc: "3.5 – 5.0t electric" },
      { label: "RX 70 Diesel/LP Gas", href: "/products/rx-70-16-20t", desc: "1.6 – 8.0t diesel and LP gas" },
      { label: "FM-X Reach Truck", href: "/products/fm-x", desc: "High lift heights in narrow aisles" },
      { label: "FM-X SE Reach Truck", href: "/products/fm-x-se", desc: "Special edition reach truck" },
      { label: "OPX Order Pickers", href: "/products/opx-20-25-plus", desc: "Efficient order picking" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks", desc: "Robust manual pallet transport" },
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
      { label: "Compact 8", href: "/products/compact-8", desc: "8m indoor electric scissor" },
      { label: "Compact 12", href: "/products/compact-12", desc: "12m electric scissor lift" },
      { label: "HS15 E PRO", href: "/products/hs15-e-pro", desc: "15m heavy duty electric" },
      { label: "HT23 RTJ O", href: "/products/ht23-rtj-o", desc: "23m telescopic boom" },
      { label: "HA16 RTJ", href: "/products/ha16-rtj", desc: "16m articulating boom" },
      { label: "HLA 16 PX", href: "/products/hla16-px", desc: "Self-propelled boom" },
      { label: "Star 6", href: "/products/star-6", desc: "Compact vertical mast" },
      { label: "Quick Up 8", href: "/products/quick-up-8", desc: "Push-around platform" },
    ],
  },
  {
    label: "More Products",
    href: "/services",
    children: [
      { label: "Lithium Ion Batteries", href: "/products/forklift-batteries", desc: "EIKTO forklift batteries" },
      { label: "Plastic Pallets", href: "/products/plastic-pallets", desc: "CS3, EURO H1, D1, CR3, H3" },
      { label: "Stretch Wrapping", href: "/products/stretch-wrapping-machines", desc: "Atlanta Stretch machines" },
      { label: "Scrubber Dryers", href: "/products/scrubber-dryers", desc: "Cleaning machines" },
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
      className="absolute top-full left-0 right-0 bg-white rounded-b-2xl border-t border-gray-200 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.3)] z-50"
    >
      <div className="max-w-7xl mx-auto px-0">
        <div className="flex min-h-[420px]">
          <div className="w-56 shrink-0 py-4 border-r border-gray-100">
            {menuData.map((item, i) => (
              <button
                key={item.label}
                onMouseEnter={() => handleMouseEnter(i)}
                className={`w-full text-left px-5 py-3 text-sm font-semibold transition-all duration-200 flex items-center justify-between ${
                  activeIndex === i
                    ? "text-[#d4890a] bg-[#d4890a]/5"
                    : "text-gray-700 hover:text-[#d4890a] hover:bg-gray-50"
                }`}
              >
                {item.label}
                <svg
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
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

          <div className="flex-1 p-6 overflow-hidden">
            {activeIndex !== null && menuData[activeIndex] && (
              <div className="animate-fade-in">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
                  {menuData[activeIndex].label}
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1">
                  {menuData[activeIndex].children?.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={onClose}
                      className="group flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200"
                    >
                      {child.image && (
                        <div className="w-14 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                          <img
                            src={child.image}
                            alt={child.label}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-900 group-hover:text-[#d4890a] transition-colors leading-snug">
                          {child.label}
                        </div>
                        {child.desc && (
                          <div className="text-xs text-gray-400 mt-0.5 leading-snug">
                            {child.desc}
                          </div>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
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
