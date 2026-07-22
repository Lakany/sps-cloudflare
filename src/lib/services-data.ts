export interface SubService {
  slug: string;
  category: string;
  categorySlug: string;
  name: string;
  tag: string;
  image: string;
  description: string;
  features: string[];
  advantages?: string[];
  specs?: { label: string; value: string }[];
  relatedLink?: string;
}

export const subServices: SubService[] = [
  // Storage Solutions
  {
    slug: "shuttle-racking",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Shuttle Racking",
    tag: "Maximum Space Utilization",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle.jpg",
    description: "The pallet shuttle system is a high-density storage system. The main concept is a carrier used to move pallets within a specifically designed racking structure, resulting in optimized storage capacity. Up to 80% more capacity than regular storage solutions.",
    features: [
      "Semi-automated high-density storage",
      "Up to 80% more capacity than regular storage",
      "LIFO and FIFO possible in the same installation",
      "Lane depth is unlimited",
      "Remote controlled by forklift driver",
      "Lithium batteries with 16h autonomy",
      "CE certified and ISO 9001",
      "Works in temperatures from -30°C upwards",
      "Inventory counting capability",
    ],
    advantages: [
      "The highest possible storage density",
      "Can be used for new installations or refurbishments",
      "Independent from number and depth of lanes",
      "More shuttles = higher performance",
      "Electro-mechanical lifting, easy to maintain",
    ],
    specs: [
      { label: "Speed (loaded)", value: "0.8 m/s" },
      { label: "Speed (empty)", value: "1.0 m/s" },
      { label: "Load capacity", value: "25 - 1500 kg" },
      { label: "Battery autonomy", value: "Up to 16 hours" },
      { label: "Charging time", value: "Max 3 hours" },
      { label: "Temperature range", value: "-30°C and upwards" },
    ],
  },
  {
    slug: "conventional-pallet-racking",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Conventional Pallet Racking",
    tag: "Selectivity",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/conventional-pallet-racking-warehouse.jpg",
    description: "The most universal system for direct and single access to each pallet. The optimal solutions for warehouses with palletized products and a wide variety of SKUs.",
    features: [
      "Total stock control - each space holds one pallet",
      "Maximum adaptability to any load type",
      "Can be combined with longspan beams",
      "Direct access to every pallet",
      "Suitable for wide variety of SKUs",
      "High bay racking available",
    ],
    advantages: [
      "Most universal racking system",
      "Easy installation and reconfiguration",
      "Compatible with all pallet types",
      "Scalable for any warehouse size",
    ],
    specs: [
      { label: "Access", value: "Direct / Single" },
      { label: "Pallet types", value: "All standard pallets" },
      { label: "Racking classes", value: "100 (no fine-positioning), 200 (with fine-positioning)" },
    ],
  },
  {
    slug: "drive-in-racking",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Drive-in Racking",
    tag: "Zero Dead Space",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/drive-in-racking-food-industry.jpg",
    description: "Based on storage by accumulation principle, enabling the highest use of available space in terms of both area and height. Designed for homogenous products with large number of pallets per SKU.",
    features: [
      "Up to 85% space utilization",
      "Removal of aisles between racking",
      "LIFO and FIFO systems available",
      "Three types: single, double, and drive-through",
      "Ground rails for guidance and protection",
      "Large number of pallets per SKU",
    ],
    advantages: [
      "Maximum profitability of available space",
      "Ideal for homogenous products",
      "Reduced aisle space",
      "High storage density",
    ],
    specs: [
      { label: "Space utilization", value: "Up to 85%" },
      { label: "Management systems", value: "LIFO (drive-in) / FIFO (drive-through)" },
      { label: "Types", value: "Single, Double, Drive-through" },
    ],
  },
  {
    slug: "pallet-live-storage",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Pallet Live Storage",
    tag: "Efficient & Ultra-Dense",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/pallet-live-picking.jpg",
    description: "Provides efficient and ultra-dense storage of palletized goods with fewer aisles. Increases storage capacity considerably and reduces unnecessary internal transport.",
    features: [
      "FIFO and LIFO systems available",
      "Fewer aisles needed",
      "Back-up stock in each lane",
      "Gravity-based movement",
      "Reduces travel time between locations",
      "Reduces energy costs - lighting limited to load/unload areas",
    ],
    advantages: [
      "Considerably increased storage capacity",
      "Facilitates order processing",
      "Long storage lanes for large volumes",
      "Lower refrigerating costs in cold stores",
    ],
    specs: [
      { label: "Types", value: "FIFO / LIFO" },
      { label: "Movement", value: "Gravity-based" },
    ],
  },
  {
    slug: "long-span-shelving",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Long Span Shelving",
    tag: "Storage for All Requirements",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/stow-atlas-pallet-shuttle1111.jpg",
    description: "Manual selection shelving designed for medium-sized goods and components. Adjustable shelf levels for complete flexibility.",
    features: [
      "Manual selection shelving",
      "Adjustable shelf levels",
      "Easy installation and reconfiguration",
      "Suitable for medium-sized goods",
      "Various accessories available",
    ],
    specs: [
      { label: "Access", value: "Manual / Direct" },
      { label: "Load type", value: "Medium-sized goods" },
    ],
  },
  {
    slug: "light-shelving",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Light Shelving",
    tag: "Spare Parts and Archive",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/live2.jpg",
    description: "Light duty shelving for spare parts, archives and small items. Easy access and organization for office and warehouse environments.",
    features: [
      "Light duty construction",
      "Easy access and organization",
      "Suitable for spare parts and archives",
      "Adjustable shelf heights",
      "Quick assembly",
    ],
  },
  {
    slug: "mezzanine-racking-system",
    category: "Storage Solutions",
    categorySlug: "storage",
    name: "Mezzanine Racking System",
    tag: "Easy Access Multi Floor",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/1-3.png",
    description: "Special designed multi-tier system allowing to create additional workspace within the warehouse. Heavy or light duty shelving with walkways, railings, stairs, loading doors.",
    features: [
      "Multi-tier workspace creation",
      "Heavy or light duty shelving",
      "Walkways, railings, stairs included",
      "Plywood, steel grating, MDF platforms",
      "Totally dismountable and re-usable",
      "Easily modifiable structure and dimensions",
      "Modular construction for extension",
    ],
    advantages: [
      "Increasing workspace in warehouse",
      "Design variety according to specific needs",
      "Extension possibility due to modular construction",
    ],
  },

  // STILL Forklifts
  {
    slug: "electric-forklift-trucks",
    category: "STILL Forklift Trucks",
    categorySlug: "forklifts",
    name: "Electric Forklift Trucks",
    tag: "The right solution for any application",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Elektrostapler_HB.jpg",
    description: "Zero emission, quiet operation forklifts. Various capacity ranges ideal for indoor and outdoor use. Highly optimized in strength, precision, ergonomics, safety and environmental responsibility.",
    features: [
      "Zero emission operation",
      "Quiet and efficient",
      "Various capacity ranges",
      "Indoor and outdoor use",
      "Advanced ergonomics",
      "Low maintenance requirements",
    ],
  },
  {
    slug: "diesel-gas-forklift-trucks",
    category: "STILL Forklift Trucks",
    categorySlug: "forklifts",
    name: "Diesel and LP Gas Forklift Trucks",
    tag: "Everything is covered",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Dieselstapler_3840x1400.jpg",
    description: "Powerful and versatile forklifts for outdoor and heavy duty applications. Diesel and LP gas options for every situation.",
    features: [
      "High power output",
      "Outdoor and heavy duty use",
      "Diesel and LP gas options",
      "Robust construction",
      "Easy maintenance",
    ],
  },
  {
    slug: "reach-trucks",
    category: "STILL Forklift Trucks",
    categorySlug: "forklifts",
    name: "Reach Trucks",
    tag: "Innovation at every level",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/STILL_Hauptbuehne_Fahrzeuge_Neufahrzeuge_Schubmaststapler_3840x1400.jpg",
    description: "High lift heights in narrow aisles with excellent visibility and ergonomics. Innovation at every level for maximum efficiency.",
    features: [
      "High lift heights",
      "Narrow aisle operation",
      "Excellent visibility",
      "Advanced ergonomics",
      "Precise handling",
    ],
  },
  {
    slug: "order-pickers",
    category: "STILL Forklift Trucks",
    categorySlug: "forklifts",
    name: "Order Pickers",
    tag: "Our professionals for every dimension",
    image: "https://sps-intl.com/wp-content/uploads/2021/03/OPX_Kommissionierer_Neufahrzeuge_Hauptbuehne.jpg",
    description: "Efficient order picking at various heights. Operator platform models for comfortable and productive picking operations.",
    features: [
      "Efficient order picking",
      "Various height capabilities",
      "Operator platform models",
      "Comfortable operation",
      "High productivity",
    ],
  },

  // Door Solutions
  {
    slug: "industrial-sectional-doors",
    category: "Door Solutions",
    categorySlug: "doors",
    name: "Industrial Sectional Doors",
    tag: "Space-saving door systems",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/operator-industrial-sectional-doors-500x500-1.png",
    description: "Space-saving door systems that can be adapted to different industrial facilities using various track applications. Robust and reliable for daily use.",
    features: [
      "Space-saving design",
      "Various track applications",
      "Adaptable to industrial facilities",
      "Robust construction",
      "Reliable daily operation",
      "Insulated options available",
    ],
  },
  {
    slug: "pvc-high-speed-doors",
    category: "Door Solutions",
    categorySlug: "doors",
    name: "PVC High Speed Doors",
    tag: "Rapid operation",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/banner2.jpg",
    description: "Fast opening and closing for high traffic areas. Energy efficient solutions for warehouses and production facilities.",
    features: [
      "Fast opening/closing speed",
      "High traffic area suitable",
      "Energy efficient",
      "Wind resistant",
      "Self-repairing curtain option",
    ],
  },
  {
    slug: "cold-chain-solutions",
    category: "Door Solutions",
    categorySlug: "doors",
    name: "Cold Chain Solutions",
    tag: "Temperature control",
    image: "https://sps-intl.com/wp-content/uploads/2021/04/999.jpg",
    description: "Insulated doors for cold storage and temperature sensitive goods. Maintain precise temperature control throughout your cold chain.",
    features: [
      "Insulated construction",
      "Temperature control",
      "Cold storage suitable",
      "Energy efficient sealing",
      "Fast operation",
    ],
  },
  {
    slug: "air-curtains",
    category: "Door Solutions",
    categorySlug: "doors",
    name: "Air Curtains",
    tag: "HVAC and energy saving",
    image: "https://sps-intl.com/wp-content/uploads/2022/06/VCST4_CZ_Olomouc_Moritz-Gallery-1.png",
    description: "Air curtains, heat recovery units and a wide range of HVAC products for commercial and industrial buildings.",
    features: [
      "Air curtains for doorways",
      "Heat recovery units",
      "HVAC products range",
      "Energy saving solutions",
      "Climate control",
    ],
  },

  // HAULOTTE
  {
    slug: "scissor-lifts",
    category: "HAULOTTE Access Platforms",
    categorySlug: "haulotte",
    name: "Scissor Lifts",
    tag: "Electric and diesel options",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-cis.png",
    description: "Electric and diesel scissor lifts for various heights and applications. Robust aerial work platform specialist.",
    features: [
      "Electric and diesel options",
      "Various platform heights",
      "Indoor and outdoor use",
      "Compact design",
      "High load capacity",
    ],
  },
  {
    slug: "telescopic-booms",
    category: "HAULOTTE Access Platforms",
    categorySlug: "haulotte",
    name: "Telescopic Booms",
    tag: "Maximum reach",
    image: "https://sps-intl.com/wp-content/uploads/2021/07/picto-nac-tel.png",
    description: "Telescopic boom lifts for maximum horizontal reach. Ideal for construction and maintenance at height.",
    features: [
      "Maximum horizontal reach",
      "High working heights",
      "360° turret rotation",
      "Rough terrain capability",
      "Diesel and electric options",
    ],
  },

  // Lithium
  {
    slug: "forklift-batteries",
    category: "Lithium Ion Batteries",
    categorySlug: "lithium",
    name: "Forklift Batteries",
    tag: "Industrial vehicle power",
    image: "https://sps-intl.com/wp-content/uploads/2024/06/1212.png",
    description: "EIKTO lithium ion batteries for forklift trucks and industrial vehicles. SPS is exclusive dealer in Jordan.",
    features: [
      "Lithium ion technology",
      "Fast charging",
      "Long cycle life",
      "Maintenance free",
      "Environmentally friendly",
      "Compatible with all major forklift brands",
    ],
  },

  // Pallets
  {
    slug: "plastic-pallets",
    category: "Pallets & Packaging",
    categorySlug: "pallets",
    name: "Plastic Pallets",
    tag: "Hygienic and long life",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/03_CS3_7mm_standing_front_new-170x300.jpg",
    description: "Complete range of industrial plastic pallets including CS3, EURO H1, D1, CR3, H3, TC3 series. For food, pharmaceutical, chemical and general industrial use.",
    features: [
      "CS3: Multi-talented industrial pallet",
      "EURO H1: No. 1 hygienic pallet, 12+ year life",
      "D1: True allrounder, only 12kg",
      "CR3/CR3-5: Heavy duty, 1400kg high rack",
      "H3: Cold storage rated to -40°C",
      "TC3: Cleanroom applications",
      "RFID transponder integration available",
      "Palgrip anti-slip runners",
    ],
  },
  {
    slug: "stretch-wrapping-machines",
    category: "Pallets & Packaging",
    categorySlug: "pallets",
    name: "Stretch Wrapping Machines",
    tag: "Turntable wrapping",
    image: "https://sps-intl.com/wp-content/uploads/2021/05/1.png",
    description: "Atlanta Stretch turntable wrapping machines. Easy installation, low maintenance costs, robust and durable.",
    features: [
      "Turntable wrapping machines",
      "Easy installation",
      "Low maintenance costs",
      "Robust and durable",
      "LLDPE Stretch-film compatible",
      "Automatic height sensing",
      "Variable speed control",
      "Film pre-stretching system available",
    ],
  },
];

export function getSubServiceBySlug(slug: string): SubService | undefined {
  return subServices.find((s) => s.slug === slug);
}

export function getSubServicesByCategory(categorySlug: string): SubService[] {
  return subServices.filter((s) => s.categorySlug === categorySlug);
}

export function getAllSlugs(): string[] {
  return subServices.map((s) => s.slug);
}
