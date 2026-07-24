"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

const categories = [
  {
    label: "Storage Solutions",
    href: "/services",
    color: "#3b82f6",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    children: [
      { label: "Shuttle Racking", href: "/products/shuttle-racking/", img: "/shuttle-racking.jpg" },
      { label: "Conventional Pallet Racking", href: "/products/conventional-pallet-racking/", img: "/pallet-racking.jpg" },
      { label: "Drive-in Racking", href: "/products/drive-in-racking/", img: "/pallet-racking.jpg" },
      { label: "Pallet Live Storage", href: "/products/pallet-live-storage/", img: "/pallet-racking.jpg" },
      { label: "High Bay Racking", href: "/products/high-bay-racking/", img: "/warehouse-interior.jpg" },
      { label: "Long Span Shelving", href: "/products/long-span-shelving/", img: "/warehouse-interior.jpg" },
      { label: "Mezzanine Racking", href: "/products/mezzanine-racking-system/", img: "/warehouse-interior.jpg" },
      { label: "Light Shelving", href: "/products/light-shelving/", img: "/warehouse-interior.jpg" },
    ],
  },
  {
    label: "STILL Forklifts",
    href: "/services",
    color: "#d4890a",
    icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1",
    children: [
      { label: "RX 50 Electric", href: "/products/rx-50-10-16t/", img: "/forklift1.jpg" },
      { label: "RX 60 Electric 2.5-3.5t", href: "/products/rx-60-25-35t/", img: "/forklift1.jpg" },
      { label: "RX 60 Electric 3.5-5.0t", href: "/products/rx-60-35-50t/", img: "/forklift1.jpg" },
      { label: "RX 70 Diesel/LP Gas", href: "/products/rx-70-16-20t/", img: "/forklift2.jpg" },
      { label: "FM-X Reach Truck", href: "/products/fm-x/", img: "/forklift1.jpg" },
      { label: "FM-X SE Reach Truck", href: "/products/fm-x-se/", img: "/forklift1.jpg" },
      { label: "OPX Order Pickers", href: "/products/opx-20-25-plus/", img: "/forklift2.jpg" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks/", img: "/forklift2.jpg" },
    ],
  },
  {
    label: "Door Solutions",
    href: "/services",
    color: "#8b5cf6",
    icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
    children: [
      { label: "Sectional Doors", href: "/products/sectional-doors/", img: "/doors.jpg" },
      { label: "High Speed Doors", href: "/products/high-speed-doors/", img: "/doors.jpg" },
      { label: "Rolling Shutters", href: "/products/rolling-shutters/", img: "/industrial-door.jpg" },
      { label: "Cold Chain Doors", href: "/products/cold-chain-doors/", img: "/doors.jpg" },
      { label: "Garage Doors", href: "/products/garage-doors/", img: "/industrial-door.jpg" },
      { label: "Hinged Doors", href: "/products/hinged-doors/", img: "/doors.jpg" },
      { label: "Air Curtains", href: "/products/air-curtains/", img: "/industrial-door.jpg" },
      { label: "Loading Dock", href: "/products/loading-dock/", img: "/doors.jpg" },
    ],
  },
  {
    label: "HAULOTTE Platforms",
    href: "/services",
    color: "#10b981",
    icon: "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7",
    children: [
      { label: "Compact 8", href: "/products/compact-8/", img: "/forklift1.jpg" },
      { label: "Compact 12", href: "/products/compact-12/", img: "/forklift2.jpg" },
      { label: "HS15 E PRO", href: "/products/hs15-e-pro/", img: "/forklift2.jpg" },
      { label: "HT23 RTJ O", href: "/products/ht23-rtj-o/", img: "/forklift1.jpg" },
      { label: "HA16 RTJ", href: "/products/ha16-rtj/", img: "/forklift2.jpg" },
      { label: "HLA 16 PX", href: "/products/hla16-px/", img: "/forklift2.jpg" },
      { label: "Star 6", href: "/products/star-6/", img: "/forklift1.jpg" },
      { label: "Quick Up 8", href: "/products/quick-up-8/", img: "/forklift2.jpg" },
    ],
  },
  {
    label: "More Products",
    href: "/services",
    color: "#ef4444",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    children: [
      { label: "Lithium Ion Batteries", href: "/products/forklift-batteries/" },
      { label: "Plastic Pallets", href: "/products/plastic-pallets/" },
      { label: "Stretch Wrapping", href: "/products/stretch-wrapping-machines/" },
      { label: "Scrubber Dryers", href: "/products/scrubber-dryers/" },
    ],
  },
];

interface MegaMenuProps {
  onClose: () => void;
}

export default function MegaMenu({ onClose }: MegaMenuProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 200);
  }, [onClose]);

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  const cat = categories[activeIdx];

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-200 ${closing ? "opacity-0" : "opacity-100"}`}
        onClick={close}
      />

      <div className="fixed top-[72px] left-0 right-0 z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`pointer-events-auto transition-all duration-200 origin-top ${
              closing ? "opacity-0 scale-y-95" : visible ? "opacity-100 scale-y-100" : "opacity-0 scale-y-95"
            }`}
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 flex" style={{ minHeight: 460 }}>

              {/* LEFT SIDEBAR */}
              <div className="w-[300px] shrink-0 bg-gray-50 border-r border-gray-100">
                <div className="px-5 py-4 border-b border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Browse Categories</p>
                </div>
                {categories.map((c, i) => (
                  <button
                    key={c.label}
                    onMouseEnter={() => setActiveIdx(i)}
                    className={`w-full text-left px-5 py-4 flex items-center gap-4 transition-all ${activeIdx === i ? "bg-white shadow-sm" : "hover:bg-white/60"}`}
                  >
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: activeIdx === i ? c.color + "18" : c.color + "0a", color: c.color }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={c.icon} />
                      </svg>
                    </span>
                    <span className={`text-sm font-semibold flex-1 ${activeIdx === i ? "text-gray-900" : "text-gray-600"}`}>
                      {c.label}
                    </span>
                    <svg className={`w-4 h-4 shrink-0 ${activeIdx === i ? "text-gray-900 rotate-90" : "text-gray-300"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>

              {/* RIGHT CONTENT */}
              <div className="flex-1 bg-white p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{cat.label}</h3>
                    <p className="text-sm text-gray-400">{cat.children.length} products</p>
                  </div>
                  <Link href={cat.href} onClick={close} className="text-sm font-semibold px-4 py-2 rounded-lg" style={{ color: cat.color, backgroundColor: cat.color + "12" }}>
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {cat.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={close}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all group border border-transparent hover:border-gray-100"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                        {child.img ? (
                          <img src={child.img} alt={child.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: cat.color + "15" }}>
                            <svg className="w-7 h-7" style={{ color: cat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                          </div>
                        )}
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
      </div>
    </>
  );
}
