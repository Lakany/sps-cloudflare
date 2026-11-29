"use client";

import Link from "next/link";
import { type ReactNode, type KeyboardEvent, useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

type Product = { label: string; href: string; img: string };
type Category = { id: number; label: string; color: string; icon: string; children: Product[] };

const categories: Category[] = [
  {
    label: "Storage",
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
    label: "Forklifts",
    color: "#d4890a",
    icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1",
    children: [
      { label: "RX 50 Electric 1.0-1.6t", href: "/products/rx-50-10-16t/", img: "/still-electric.jpg" },
      { label: "RX 60 Electric 2.5-3.5t", href: "/products/rx-60-25-35t/", img: "/still-electric.jpg" },
      { label: "RX 70 Diesel/LP Gas", href: "/products/rx-70-16-20t/", img: "/still-diesel.jpg" },
      { label: "FM-X Reach Truck", href: "/products/fm-x/", img: "/still-reach.jpg" },
      { label: "OPX Order Pickers", href: "/products/opx-20-25-plus/", img: "/still-picker.jpg" },
      { label: "Hand Pallet Trucks", href: "/products/hand-pallet-trucks/", img: "/still-handpallet.jpg" },
      { label: "Stacker Trucks", href: "/products/still-stacker/", img: "/still-stacker.jpg" },
      { label: "Platform Trucks", href: "/products/still-platform/", img: "/still-platform.jpg" },
    ],
  },
  {
    label: "Doors",
    color: "#8b5cf6",
    icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
    children: [
      { label: "Sectional Doors", href: "/products/sectional-doors/", img: "/door-sectional.png" },
      { label: "High Speed Doors", href: "/products/high-speed-doors/", img: "/door-highspeed.jpg" },
      { label: "Rolling Shutters", href: "/products/rolling-shutters/", img: "/door-rolling.jpg" },
      { label: "Cold Chain Doors", href: "/products/cold-chain-doors/", img: "/door-coldchain.jpg" },
      { label: "Garage Doors", href: "/products/garage-doors/", img: "/door-garage.jpg" },
      { label: "Air Curtains", href: "/products/air-curtains/", img: "/door-aircurtain.png" },
      { label: "Loading Dock", href: "/products/loading-dock/", img: "/door-loadingdock.jpg" },
    ],
  },
  {
    label: "Platforms",
    color: "#10b981",
    icon: "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7",
    children: [
      { label: "Compact 8", href: "/products/compact-8/", img: "/haulotte-compact8.jpg" },
      { label: "Compact 12", href: "/products/compact-12/", img: "/haulotte-compact12.jpg" },
      { label: "HS15 E PRO", href: "/products/hs15-e-pro/", img: "/haulotte-hs15epro.jpg" },
      { label: "HT23 RTJ O", href: "/products/ht23-rtj-o/", img: "/haulotte-telescopic.png" },
      { label: "HA16 RTJ", href: "/products/ha16-rtj/", img: "/haulotte-articulating.png" },
      { label: "Star 6", href: "/products/star-6/", img: "/haulotte-mast.png" },
    ],
  },
  {
    label: "More",
    color: "#ef4444",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    children: [
      { label: "Lithium Ion Batteries", href: "/products/forklift-batteries/", img: "/battery-eikto.png" },
      { label: "Plastic Pallets", href: "/products/plastic-pallets/", img: "/storage-shuttle.jpg" },
      { label: "Stretch Wrapping", href: "/products/stretch-wrapping-machines/", img: "/storage-shuttle.jpg" },
      { label: "Scrubber Dryers", href: "/products/scrubber-dryers/", img: "/door-industrial.jpg" },
    ],
  },
].map((c, idx) => ({ ...c, id: idx }));

export default function ShiftingDropdown({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<number | null>(0);
  const [dir, setDir] = useState<null | "l" | "r">(null);

  const handleSetSelected = (val: number) => {
    if (selected !== null && selected !== val) setDir(selected > val ? "r" : "l");
    setSelected(val);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const cur = selected ?? 0;
    const next = e.key === "ArrowRight"
      ? (cur + 1) % categories.length
      : (cur - 1 + categories.length) % categories.length;
    handleSetSelected(next);
    document.getElementById(`shift-tab-${next}`)?.focus();
  };

  return (
    <div className="relative" onKeyDown={onKeyDown}>
      <div className="flex h-fit gap-1" role="tablist" aria-label="Product categories">
        {categories.map((c) => (
          <button
            id={`shift-tab-${c.id}`}
            key={c.id}
            role="tab"
            aria-selected={selected === c.id}
            aria-controls="overlay-content"
            onMouseEnter={() => handleSetSelected(c.id)}
            onFocus={() => handleSetSelected(c.id)}
            onClick={() => handleSetSelected(c.id)}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#d4890a]/60 ${
              selected === c.id
                ? "bg-white/10 text-white"
                : "text-white/50 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>{c.label}</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${selected === c.id ? "rotate-180 text-white" : ""}`}
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <Content dir={dir} selected={selected} onClose={onClose} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Content({
  selected,
  dir,
}: {
  selected: number;
  dir: null | "l" | "r";
  onClose: () => void;
}) {
  return (
    <motion.div
      id="overlay-content"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute left-0 top-[calc(100%+18px)] z-[70] w-[620px] rounded-2xl border border-white/10 bg-[#0f1624]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl"
    >
      <Bridge />
      <Nub selected={selected} />

      {categories.map((c) => (
        <div className="overflow-hidden" key={c.id}>
          {selected === c.id && (
            <motion.div
              initial={{ opacity: 0, x: dir === "l" ? 60 : dir === "r" ? -60 : 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: c.color + "22", color: c.color }}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={c.icon} />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">{c.label} Solutions</h3>
                    <p className="text-[11px] text-white/40">{c.children.length} products</p>
                  </div>
                </div>
                <Link
                  href="/services"
                  className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{ color: c.color, backgroundColor: c.color + "18" }}
                >
                  View all <ArrowRight size={13} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {c.children.map((p) => (
                  <Link
                    key={p.label}
                    href={p.href}
                    className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-2 transition-all hover:border-white/15 hover:bg-white/[0.06]"
                  >
                    <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white/5">
                      <img
                        src={p.img}
                        alt={p.label}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span className="line-clamp-2 text-xs font-medium leading-tight text-white/70 group-hover:text-white">
                      {p.label}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      ))}
    </motion.div>
  );
}

const Bridge = () => <div className="absolute -top-[18px] left-0 right-0 h-[18px]" />;

function Nub({ selected }: { selected: number }) {
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const hovered = document.getElementById(`shift-tab-${selected}`);
    const overlay = document.getElementById("overlay-content");
    if (!hovered || !overlay) return;
    const r = hovered.getBoundingClientRect();
    const o = overlay.getBoundingClientRect();
    setLeft(r.left + r.width / 2 - o.left);
  }, [selected]);

  return (
    <motion.span
      style={{ clipPath: "polygon(0 0, 100% 0, 50% 50%, 0% 100%)" }}
      animate={{ left }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="absolute top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-white/10 bg-[#0f1624]"
    />
  );
}
