// ============================================
// TECHNOLOGIES / PRODUCTS DATA
// ============================================

export interface Technology {
  id: string
  name: string
  shortName: string
  category: "inkjet" | "dod" | "laser" | "thermal" | "print-apply" | "vision"
  tagline: string
  description: string
  features: string[]
  applications: string[]
  specifications: {
    printSpeed?: string
    resolution?: string
    printHeight?: string
    connectivity?: string
    languages?: string
    codeTypes?: string
    [key: string]: string | undefined
  }
  image: string
  gallery?: string[]
}

export const technologies: Technology[] = [
  // CONTINUOUS INKJET
  {
    id: "alpha-jet",
    name: "alphaJET Continuous Inkjet",
    shortName: "alphaJET CIJ",
    category: "inkjet",
    tagline: "High-speed continuous inkjet for production lines",
    description:
      "Reliable, high-speed coding on virtually any substrate, for 24/7 operation.",
    features: [
      "Auto-cleaning print head",
      "Quick-dry inks for all surfaces",
      "Remote monitoring capability",
      "Tool-free maintenance",
      "Multi-line printing up to 5 lines",
      "Energy-efficient operation",
    ],
    applications: [
      "Beverage bottles and cans",
      "Food packaging",
      "Pharmaceutical cartons",
      "Cable and wire marking",
      "Cosmetics packaging",
    ],
    // Figures from the alphaJET mondo, into and 5 X-FP data sheets (lib/products.ts).
    // The page covers the whole range, so speed is given as the range across models.
    specifications: {
      printSpeed: "385 - 950 m/min",
      printHeight: "0.8 - 15 mm",
      resolution: "48 dots on the 5 X-FP",
      printLines: "Up to 5",
      connectivity: "Ethernet, USB, RS-232",
      codeTypes: "Dates, barcodes, QR, logos",
    },
    image: "/images/technologies/AJ5-X.webp",
  },


  // LASER CODING
  {
    id: "laser-co2",
    name: "CO2 Laser Coders",
    shortName: "CO2 Laser",
    category: "laser",
    tagline: "Permanent marking without consumables",
    description:
      "Permanent, high-contrast marks on plastics and coatings, with zero consumables.",
    features: [
      "No consumables required",
      "Permanent, tamper-proof marks",
      "High-speed galvo technology",
      "Air-cooled operation",
      "Compact integration design",
      "Multiple wavelength options",
    ],
    applications: [
      "PET bottles",
      "Glass containers",
      "Paper and cardboard",
      "Wood products",
      "Leather goods",
    ],
    // Source: https://coding.koenig-bauer.com/en/p/laser-systems (read 2026-12-28).
    // SPA2 D UV 5/15 W and 250 m/min, SPA2 C 10/30/80 W and 250 m/min,
    // SPA2 F 20/50/100 W and 600 m/min, SPA2 D 6/10/20 W and 250 m/min.
    // The page publishes no resolution or marking field for these models.
    specifications: {
      printSpeed: "250 - 600 m/min",
      laserPower: "5/15 W UV, 10/30/80 W CO2, 20/50/100 W fibre, 6/10/20 W YAG",
      connectivity: "Ethernet, Profinet",
      codeTypes: "Text, graphics, 2D codes",
    },
    image: "/images/technologies/csm_Laser_Avocado_900x675_461dc0bd27.webp",
  },
  {
    id: "dod-inkjet",
    name: "DOD-Inkjet Systems",
    shortName: "DOD-Inkjet Systems",
    category: "dod",
    tagline: "High-Resolution Print Quality",
    description:
      "High-resolution printing of variable data, texts, logos and 1D and 2D codes.",
    features: [
      "High-resolution printing up to 360 × 1,440 dpi",
      "Print heights up to 72 mm",
      "Oil-based and UV ink options",
      "Contrast per Element technology for optimized ink usage",
      "GS1-compatible marking for 1D and 2D codes",
      "Easy integration with existing production lines",
    ],
    applications: [
      "Primary packaging",
      "Food & Beverage",
      "Cosmetics",
      "Automotive ",
      "Glass, plastic, cardboard, paper and metal surfacess",
    ],
    // Source: https://coding.koenig-bauer.com/en/p/dod-inkjet-systems (read 2026-12-28).
    // HRX GS05/GS10: 72 mm, 250 m/min, 90-360 dpi vertical, 180-1,440 dpi horizontal.
    // MRX72e: 72 mm, 110 m/min, 180 dpi vertical, 180-720 dpi horizontal.
    specifications: {
      printSpeed: "Up to 250 m/min",
      resolution: "Up to 1,440 dpi",
      printHeight: "Up to 72 mm",
      printTechnology: "Piezo drop-on-demand",
      inkOptions: "Oil based (mineral oil-free) / UV ink",
      codeTypes: "Texts, logos, 1D and 2D codes",
      models: "betaJET HRX GS05 / GS10, betaJET MRX72e",
    },
    image: "/images/technologies/DoD.jpg",
  },

  // THERMAL TRANSFER OVERPRINT (TTO)
  {
    id: "tto-ttprint",
    name: "Thermal Transfer Overprint (TTO)",
    shortName: "ttPRINT",
    category: "thermal",
    tagline: "High-resolution coding on flexible packaging",
    description:
      "Durable codes printed straight onto flexible packaging, films, pouches and labels.",
    features: [
      "300 dpi (12 dots/mm) print resolution",
      "Prints on films, pouches, tray seals, labels and folding cartons",
      "Text, logos, 1D and 2D barcodes and QR codes",
      "Abrasion- and heat-resistant print",
      "Automatic ribbon save with exchangeable cassette",
      "Print widths 53.3 / 106.6 / 128 mm, custom widths up to 1,000 mm",
      "Standardised mounts for existing production lines",
      "Label software support (Labelstar Office, NiceLabel, Codesoft)",
    ],
    applications: [
      "Flexible packaging",
      "Pouches and tray seals",
      "Folding cartons",
      "Labels",
      "Pharmaceutical packaging",
      "FMCG packaging",
    ],
    // Source: https://coding.koenig-bauer.com/en/p/thermal-transfer-systems (read 2026-12-28).
    // ttPRINT 53/107/128: 12 dots/mm (300 dpi), intermittent 53.3 x 75 / 106.6 x 75 / 128 x 75 mm,
    // continuous up to 128 x 3,000 mm, 50-800 mm/s.
    specifications: {
      printSpeed: "Up to 800 mm/s",
      resolution: "300 dpi (12 dots/mm)",
      printWidth: "53.3 / 106.6 / 128 mm",
      printSurface: "Up to 128 x 3,000 mm continuous",
      ribbon: "Automatic ribbon save, exchange cassette",
      codeTypes: "1D / 2D codes, QR, text",
    },
    image: "/images/technologies/thermal-transfer.webp",
  },

  // PRINT & APPLY
  {
    id: "print-apply-2000",
    name: "Print & Apply Systems",
    shortName: "P&A 2000",
    category: "print-apply",
    tagline: "Intelligent Coding & Marking",
    description:
      "Flexible, fully automated labelling for products, packaging and pallets.",
    features: [
      "Fully automated label application",
      "Print speed up to 457 mm/s",
      "High-resolution printing up to 600 dpi",
      "Modular and scalable system",
      "Interchangeable print head",
      "Compatible with a wide range of label materials",
    ],
    applications: [
      "Product labelling",
      "Packaging labelling",
      "Pallet labelling",
      "Corner-wrap labelling",
      "Curved surface labelling",
    ],
    // Source: https://coding.koenig-bauer.com/en/p/print-apply-systems (read 2026-12-28).
    // 4PL: 457 mm/s print speed, 600 dpi resolution, label roll circumference up to 400 mm.
    specifications: {
      printSpeed: "Up to 457 mm/s",
      resolution: "Up to 600 dpi",
      labelRoll: "Up to 400 mm circumference",
      systemDesign: "Modular and scalable",
      applicationMethods: "Tamp, blow, wipe, corner wrap",
      codeTypes: "All barcode types, RFID optional",
    },
    image: "/images/technologies/PrintApply.webp",
  },

  // Hot Foil
  {
    id: "vision-verify",
  name: "Hot-Foil Systems",
  shortName: "Hot Foil",
    category: "vision",
    tagline: "Maximum Functionality",
    description:
      "Robust, durable and precise marking for demanding production environments.",
    features: [
      "Economical operation",
      "Reliable performance",
      "Durable and precise prints",
      "Over 1,000 prints per minute",
      "Low maintenance",
      "Long-lasting marking",
    ],
    applications: [
      "High-volume production",
      "Food and confectionery",
      "Film packaging",
      "Cosmetics",
      "Pharmaceutical products",
      "Tires, cables and plastics",
    ],
    // Source: https://coding.koenig-bauer.com/en/p/hot-foil-systems (read 2026-12-28).
    // vario 30 x 50 mm, 1,000 prints/min, foil 305 m, feed 2-30 mm; magno 50 x 80 mm,
    // 305 m, feed 2-50 mm; moto 20 x 20 mm, 305 m, automatic feed; TR 15 x 15 mm, 183 m.
    specifications: {
      printSpeed: "Up to 1,000 prints/min",
      printSurface: "Up to 50 × 80 mm",
      foilLength: "Up to 305 m",
      foilFeed: "2 - 50 mm, infinitely adjustable",
      systemModels: "magno, moto, TR, vario",
      printMethod: "Heat and pressure transfer",
    },
    image: "/images/technologies/vision-system.jpg",
  },
]

// ============================================
// INDUSTRIES DATA
// ============================================

export interface Industry {
  id: string
  name: string
  description: string
  challenges: string[]
  solutions: string[]
  image: string
  icon: string
}

export const industries: Industry[] = [
  {
    id: "pharmaceutical",
    name: "Pharmaceutical & Healthcare",
    description:
      "Meeting stringent regulatory requirements with serialization, track & trace, and tamper-evident coding solutions for medicines, medical devices, and healthcare products.",
    challenges: [
      "FDA/EMA serialization compliance",
      "Tamper-evident packaging",
      "Clean room compatibility",
      "Variable data printing at speed",
    ],
    solutions: [
      "Serialization-ready coding systems",
      "High-resolution thermal transfer",
      "Stainless steel laser markers",
      "Vision verification integration",
    ],
    image: "/images/industries/pharmaceutical.jpg",
    icon: "pill",
  },
  {
    id: "food-beverage",
    name: "Food & Beverage",
    description:
      "Ensuring food safety and traceability with date coding, batch tracking, and allergen marking solutions that withstand demanding production environments.",
    challenges: [
      "High-speed production lines",
      "Wet and cold environments",
      "Multiple substrate types",
      "Allergen traceability",
    ],
    solutions: [
      "IP65 rated CIJ printers",
      "Quick-dry food-grade inks",
      "Laser coding for plastics",
      "Multi-line date coding",
    ],
    image: "/images/industries/food-beverage.jpg",
    icon: "utensils",
  },
  {
    id: "cosmetics",
    name: "Cosmetics & Personal Care",
    description:
      "Premium marking solutions that maintain brand aesthetics while providing essential product information and batch traceability.",
    challenges: [
      "Small, curved surfaces",
      "Premium finish preservation",
      "Multi-language requirements",
      "Rapid SKU changes",
    ],
    solutions: [
      "Micro-character printing",
      "Non-contact laser marking",
      "Fast message changeover",
      "Contrast-optimized inks",
    ],
    image: "/images/industries/cosmetics.jpg",
    icon: "sparkles",
  },
  {
    id: "automotive",
    name: "Automotive & Parts",
    description:
      "Permanent Direct Part Marking (DPM) for component traceability throughout the vehicle lifecycle and supply chain.",
    challenges: [
      "Permanent marking requirement",
      "Various metal alloys",
      "Harsh environment resistance",
      "Industry 4.0 integration",
    ],
    solutions: [
      "Fiber laser deep engraving",
      "Dot peen marking",
      "DataMatrix DPM codes",
      "MES/ERP connectivity",
    ],
    image: "/images/industries/automotive.jpg",
    icon: "car",
  },
  {
    id: "electronics",
    name: "Electronics & Components",
    description:
      "High-precision marking for PCBs, semiconductors, and electronic components with micro-scale accuracy and material compatibility.",
    challenges: [
      "Micro-scale marking",
      "Heat-sensitive materials",
      "ESD-safe operation",
      "High-density coding",
    ],
    solutions: [
      "UV laser systems",
      "Green laser for PCBs",
      "MOPA fiber lasers",
      "Automated vision guidance",
    ],
    image: "/images/industries/electronics.jpg",
    icon: "cpu",
  },
  {
    id: "building-materials",
    name: "Building Materials",
    description:
      "Durable coding solutions for pipes, cables, lumber, and construction materials that withstand outdoor exposure and handling.",
    challenges: [
      "Continuous extrusion marking",
      "Outdoor durability",
      "Variable surface types",
      "Long print distances",
    ],
    solutions: [
      "High-throw CIJ printers",
      "Pigmented outdoor inks",
      "Large character printing",
      "Hot surface compatible",
    ],
    image: "/images/industries/building-materials.jpg",
    icon: "building",
  },
]

// ============================================
// SERVICES DATA
// ============================================

export interface Service {
  id: string
  name: string
  description: string
  features: string[]
  image: string
  icon: string
}

export const services: Service[] = [
  {
    id: "installation",
    name: "Installation & Commissioning",
    description:
      "Professional installation by certified technicians ensuring optimal integration with your production line for maximum efficiency from day one.",
    features: [
      "Site survey and planning",
      "Mechanical and electrical installation",
      "Line integration and testing",
      "Operator training included",
      "Documentation and handover",
    ],
    image: "/images/services/installation.jpg",
    icon: "wrench",
  },
  {
    id: "maintenance",
    name: "Preventive Maintenance",
    description:
      "Scheduled maintenance programs to maximize uptime and extend equipment life with predictable costs and priority service.",
    features: [
      "Annual maintenance contracts",
      "Quarterly inspections",
      "Firmware updates included",
      "Genuine spare parts",
      "Performance reporting",
    ],
    image: "/images/services/maintenance.jpg",
    icon: "settings",
  },
  {
    id: "support",
    name: "Technical Support",
    description:
      "24/7 technical support with remote diagnostics and on-site response when you need it most to minimize production downtime.",
    features: [
      "24/7 hotline support",
      "Remote diagnostics",
      "Same-day response option",
      "Multi-language engineers",
      "Spare parts inventory",
    ],
    image: "/images/services/support.jpg",
    icon: "headphones",
  },
  {
    id: "training",
    name: "Training & Education",
    description:
      "Comprehensive training programs from basic operation to advanced maintenance, delivered at your facility or our training center.",
    features: [
      "Operator certification",
      "Maintenance technician training",
      "On-site or classroom options",
      "Hands-on practical sessions",
      "Training materials provided",
    ],
    image: "/images/services/training.jpg",
    icon: "graduation-cap",
  },
  {
    id: "consumables",
    name: "Inks & Consumables",
    description:
      "Original manufacturer inks and consumables optimized for your equipment with reliable supply chain and competitive pricing.",
    features: [
      "Full ink portfolio",
      "Substrate-specific formulations",
      "Fast delivery network",
      "Technical ink support",
      "Recycling programs",
    ],
    image: "/images/services/consumables.jpg",
    icon: "droplet",
  },
  {
    id: "consulting",
    name: "Application Consulting",
    description:
      "Expert consulting to optimize your coding and marking processes, improve quality, and reduce total cost of ownership.",
    features: [
      "Process analysis",
      "Technology recommendations",
      "Cost optimization studies",
      "Compliance consulting",
      "Industry best practices",
    ],
    image: "/images/services/consulting.jpg",
    icon: "lightbulb",
  },
]

// ============================================
// COMPANY STATS
// ============================================

export const companyStats = [
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Installations" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 24, suffix: "/7", label: "Support Available" },
]

// ============================================
// TESTIMONIALS
// ============================================

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  image?: string
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ahmed Hassan",
    role: "Production Manager",
    company: "Cairo Pharmaceuticals",
    content:
      "Tecno Germany Int transformed our packaging line with their serialization solution. The implementation was smooth, and their support team is always responsive. We achieved FDA compliance ahead of schedule.",
  },
  {
    id: "2",
    name: "Mohamed El-Sayed",
    role: "Operations Director",
    company: "Delta Foods International",
    content:
      "The alphaJET printers have been running 24/7 for three years with minimal downtime. The quick-dry inks work perfectly on our wet bottle surfaces. Excellent German engineering.",
  },
  {
    id: "3",
    name: "Fatima Mahmoud",
    role: "Quality Assurance Manager",
    company: "Luxe Cosmetics Egypt",
    content:
      "The laser marking quality is outstanding - our premium packaging looks better than ever. The Tecno Germany team understood our aesthetic requirements perfectly.",
  },
]

// ============================================
// NAVIGATION
// ============================================

export const navigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "Technologies", href: "/products" },
    { name: "Industries", href: "/industries" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  technologies: [
    { name: "Continuous Inkjet", href: "/products#continuous-inkjet" },
    { name: "Laser Coding", href: "/products#laser-systems" },
    { name: "DOD Inkjet", href: "/products#dod-inkjet" },
    { name: "Thermal Transfer Overprint (TTO)", href: "/products#thermal-transfer" },
    { name: "Print & Apply", href: "/products#print-apply" },
    { name: "Hot Foil", href: "/products#hot-foil" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "News", href: "/news" },
    { name: "Contact", href: "/contact" },
  ],
}

// ============================================
// HERO SLIDES
// ============================================

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  image?: string;
  video?: string;
  /** Extra dark scrim over the video in dark mode, where the overlay is a shadow. */
  videoDarkScrim?: boolean;
  videoPanel?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    title: "Precision That Every Product Deserves",
    subtitle: "Coding & Marking Solutions",
    description:
      "Print expiry dates, production dates, batch codes, QR codes, and variable data with high-speed industrial inkjet systems built for modern manufacturing.",
    cta: { label: "Explore Technologies", href: "/products" },
    image: "/images/hero/herro.webp",
  },
  {
    id: "2",
    title: "Built for Continuous Production",
    subtitle: "On the Line",
    description: "Watch the line run at full speed.",
    cta: { label: "Explore Technologies", href: "/products" },
    image: "/images/hero/hero-line-poster.webp",
    video: "/videos/hero/hero-line.mp4",
    videoDarkScrim: true,
  },
  {
    id: "3",
    title: "Keep Production Running",
    subtitle: "Reliable Support",
    description:
      "From installation to preventive maintenance and fast technical support, we help manufacturers minimize downtime and maintain consistent production.",
    cta: { label: "Our Services", href: "/services" },
    image: "/images/hero/technician-poster.webp",
    video: "/videos/hero/technician-maintenance.mp4",
  },
]

// ============================================
// CATEGORY LABELS
// ============================================

export const categoryLabels: Record<Technology["category"], string> = {
  inkjet: "Continuous Inkjet",
  dod: "DOD-Inkjet Systems",
  laser: "Laser Coding",
  thermal: "Thermal Transfer (TTO)",
  "print-apply": "Print & Apply",
  vision: "Hot Foil",
}
