"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const categories = [
  {
    label: "Storage Solutions",
    color: "#3b82f6",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    children: [
      { label: "Shuttle Racking", href: "/products/shuttle-racking/", img: "/storage-shuttle.jpg" },
      { label: "Conventional Pallet Racking", href: "/products/conventional-pallet-racking/", img: "/storage-conventional.jpg" },
      { label: "Drive-in Racking", href: "/products/drive-in-racking/", img: "/storage-drivein.jpg" },
      { label: "Pallet Live Storage", href: "/products/pallet-live-storage/", img: "/storage-pallet-live.jpg" },
      { label: "High Bay Racking", href: "/products/high-bay-racking/", img: "/storage-highbay.jpg" },
      { label: "Long Span Shelving", href: "/products/long-span-shelving/", img: "/storage-longspan.jpg" },
      { label: "Mezzanine Racking", href: "/products/mezzanine-racking-system/", img: "/storage-mezzanine.jpg" },
      { label: "Light Shelving", href: "/products/light-shelving/", img: "/storage-light.jpg" },
    ],
  },
  {
    label: "STILL Forklifts",
    color: "#d4890a",
    icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1",
    children: [
      { label: "RX 50 Electric 1.0-1.6t", href: "/products/rx-50-10-16t/", img: "/still-electric.jpg" },
      { label: "RX 60 Electric 2.5-3.5t", href: "/products/rx-60-25-35t/", img: "/still-electric.jpg" },
      { label: "RX 60 Electric 3.5-5.0t", href: "/products/rx-60-35-50t/", img: "/still-electric.jpg" },
      { label: "RX 70 Diesel/LP Gas", href: "/products/rx-70-16-20t/", img: "/still-diesel.jpg" },
      { label: "FM-X Reach Truck", href: "/products/fm-x/", img: "/still-reach.jpg" },
      { label: "FM-X SE Reach Truck", href: "/products/fm-x-se/", img: "/still-reach.jpg" },
      { label: "OPX Order Pickers", href: "/products/opx-20-25-plus/", img: "/still-picker.jpg" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks/", img: "/still-handpallet.jpg" },
    ],
  },
  {
    label: "Door Solutions",
    color: "#8b5cf6",
    icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
    children: [
      { label: "Sectional Doors", href: "/products/sectional-doors/", img: "/door-sectional.png" },
      { label: "High Speed Doors", href: "/products/high-speed-doors/", img: "/door-highspeed.jpg" },
      { label: "Rolling Shutters", href: "/products/rolling-shutters/", img: "/door-rolling.jpg" },
      { label: "Cold Chain Doors", href: "/products/cold-chain-doors/", img: "/door-coldchain.jpg" },
      { label: "Garage Doors", href: "/products/garage-doors/", img: "/door-garage.jpg" },
      { label: "Hinged Doors", href: "/products/hinged-doors/", img: "/door-hinged.jpg" },
      { label: "Air Curtains", href: "/products/air-curtains/", img: "/door-aircurtain.png" },
      { label: "Loading Dock", href: "/products/loading-dock/", img: "/door-loadingdock.jpg" },
    ],
  },
  {
    label: "HAULOTTE Platforms",
    color: "#10b981",
    icon: "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7",
    children: [
      { label: "Compact 8", href: "/products/compact-8/", img: "/haulotte-compact8.jpg" },
      { label: "Compact 12", href: "/products/compact-12/", img: "/haulotte-compact12.jpg" },
      { label: "HS15 E PRO", href: "/products/hs15-e-pro/", img: "/haulotte-hs15epro.jpg" },
      { label: "HT23 RTJ O", href: "/products/ht23-rtj-o/", img: "/haulotte-telescopic.png" },
      { label: "HA16 RTJ", href: "/products/ha16-rtj/", img: "/haulotte-articulating.png" },
      { label: "HLA 16 PX", href: "/products/hla16-px/", img: "/haulotte-selfpropelled.png" },
      { label: "Star 6", href: "/products/star-6/", img: "/haulotte-mast.png" },
      { label: "Quick Up 8", href: "/products/quick-up-8/", img: "/haulotte-pusharound.png" },
    ],
  },
  {
    label: "More Products",
    color: "#ef4444",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    children: [
      { label: "Lithium Ion Batteries", href: "/products/forklift-batteries/", img: "/battery-eikto.png" },
      { label: "Plastic Pallets", href: "/products/plastic-pallets/", img: "/storage-shuttle.jpg" },
      { label: "Stretch Wrapping", href: "/products/stretch-wrapping-machines/", img: "/storage-shuttle.jpg" },
      { label: "Scrubber Dryers", href: "/products/scrubber-dryers/", img: "/door-industrial.jpg" },
    ],
  },
];

interface MegaMenuProps {
  onClose: () => void;
}

export default function MegaMenu({ onClose }: MegaMenuProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const cat = categories[activeIdx];

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="fixed top-[72px] left-0 right-0 z-[60]"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl shadow-black/15 border border-gray-200 flex" style={{ minHeight: 400, maxHeight: 500 }}>
          {/* SIDEBAR */}
          <div className="w-[360px] shrink-0 bg-gray-50 border-r border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Browse Categories</p>
            </div>
            {categories.map((c, i) => (
              <button
                key={c.label}
                onMouseEnter={() => setActiveIdx(i)}
                className={`w-full text-left px-5 py-[18px] flex items-center gap-4 transition-all duration-75 ${
                  activeIdx === i ? "bg-white shadow-sm border-l-[3px]" : "hover:bg-white/60 border-l-[3px] border-transparent"
                }`}
                style={activeIdx === i ? { borderLeftColor: c.color } : {}}
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: activeIdx === i ? c.color + "18" : c.color + "0a", color: c.color }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={c.icon} />
                  </svg>
                </span>
                <span className={`text-sm font-semibold ${activeIdx === i ? "text-gray-900" : "text-gray-600"}`}>
                  {c.label}
                </span>
                <svg className={`w-4 h-4 ml-auto shrink-0 transition-transform duration-150 ${activeIdx === i ? "text-gray-900 rotate-90" : "text-gray-300"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
          {/* CONTENT */}
          <div className="flex-1 bg-white p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{cat.label}</h3>
                <p className="text-sm text-gray-400">{cat.children.length} products</p>
              </div>
              <Link href="/services" onClick={onClose} className="text-sm font-semibold px-4 py-2 rounded-lg" style={{ color: cat.color, backgroundColor: cat.color + "12" }}>
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {cat.children.map((child) => (
                <Link
                  key={child.label}
                  href={child.href}
                  onClick={onClose}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all group border border-transparent hover:border-gray-100"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    <img src={child.img} alt={child.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-gray-800 group-hover:text-gray-950 leading-tight">{child.label}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}