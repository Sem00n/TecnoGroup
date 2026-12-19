// Structural data only: ids, images, links, numbers, specification values.
// Every piece of visible copy lives in lib/i18n/messages and is merged in by
// lib/content.ts, so nothing here needs translating.

export type TechnologyCategory = "inkjet" | "laser" | "thermal" | "print-apply" | "vision"

export interface TechnologyRecord {
  id: string
  category: TechnologyCategory
  image: string
  /** Specification values, keyed by the label keys in the message files. */
  specifications: Record<string, string>
}

export const technologyRecords: TechnologyRecord[] = [
  // CONTINUOUS INKJET
  {
    id: "alpha-jet",
    category: "inkjet",
    image: "/images/technologies/AJ5-X.webp",
    specifications: {
      printSpeed: "Up to 10 m/s",
      resolution: "Up to 96 dpi",
      printHeight: "1.5 - 20 mm",
      connectivity: "Ethernet, USB, RS-232",
      languages: "40+ languages",
      codeTypes: "Date, Time, Batch, Barcodes, Logos",
    },
  },

  // LASER CODING
  {
    id: "laser-co2",
    category: "laser",
    image: "/images/technologies/csm_Laser_Avocado_900x675_461dc0bd27.webp",
    specifications: {
      printSpeed: "Up to 2000 characters/sec",
      resolution: "Up to 1000 dpi",
      markingArea: "Up to 250 x 250 mm",
      connectivity: "Ethernet, Profinet",
      laserPower: "10W, 30W, 60W options",
      codeTypes: "Text, Graphics, 2D codes",
    },
  },
  {
    id: "DOD-Inkjet Systems",
    category: "laser",
    image: "/images/technologies/DoD.jpg",
    specifications: {
      printSpeed: "Up to 250 m/min",
      resolution: "Up to 360 × 1,440 dpi",
      printHeight: "Up to 72 mm",
      printingTechnology: "Piezo-DOD",
      codeTypes: "Texts, logos, 1D and 2D codes",
      inkOptions: "Oil-based, mineral-oil-free / UV ink",
      models: "betaJET MRX72e / printHeight GS10 / betaJET TJXe",
    },
  },

  // THERMAL TRANSFER
  {
    id: "tij-400",
    category: "thermal",
    image: "/images/technologies/Thermal.webp",
    specifications: {
      printSpeed: "Up to 450 mm/s",
      resolution: "Up to 300 dpi",
      printHeight: "53.3 mm / 106.6 mm / 128 mm",
      connectivity: "USB, Ethernet",
      inkTypes: "Water-based, Solvent, UV",
      codeTypes: "Barcodes, QR codes, Graphics, Text",
    },
  },

  // PRINT & APPLY
  {
    id: "print-apply-2000",
    category: "print-apply",
    image: "/images/technologies/PrintApply.webp",
    specifications: {
      printSpeed: "Up to 457 mm/s",
      resolution: "Up to 600 dpi",
      labelSize: "Up to 400 mm",
      systemDesign: "Modular and scalable",
      applicationMethods: "Tamp, Blow, Wipe, Corner wrap",
      codeTypes: "All barcode types, RFID optional",
    },
  },

  // HOT FOIL
  {
    id: "vision-verify",
    category: "vision",
    image: "/images/technologies/vision-system.jpg",
    specifications: {
      printSpeed: "Up to 1,000 prints/min",
      printSurface: "Up to 50 × 80 mm",
      foilLength: "Up to 305 m",
      foilFeed: "2 - 50 mm adjustable",
      systemModels: "nano, vario, moto, magno, TR",
      printMethod: "Heat and pressure transfer",
    },
  },
]

// ============================================
// INDUSTRIES
// ============================================

export interface IndustryRecord {
  id: string
  image: string
  icon: string
}

export const industryRecords: IndustryRecord[] = [
  { id: "pharmaceutical", image: "/images/industries/pharmaceutical.jpg", icon: "pill" },
  { id: "food-beverage", image: "/images/industries/food-beverage.jpg", icon: "utensils" },
  { id: "cosmetics", image: "/images/industries/cosmetics.jpg", icon: "sparkles" },
  { id: "automotive", image: "/images/industries/automotive.jpg", icon: "car" },
  { id: "electronics", image: "/images/industries/electronics.jpg", icon: "cpu" },
  { id: "building-materials", image: "/images/industries/building-materials.jpg", icon: "building" },
]

// ============================================
// SERVICES
// ============================================

export interface ServiceRecord {
  id: string
  image: string
  icon: string
}

export const serviceRecords: ServiceRecord[] = [
  { id: "installation", image: "/images/services/installation.jpg", icon: "wrench" },
  { id: "maintenance", image: "/images/services/maintenance.jpg", icon: "settings" },
  { id: "support", image: "/images/services/support.jpg", icon: "headphones" },
  { id: "training", image: "/images/services/training.jpg", icon: "graduation-cap" },
  { id: "consumables", image: "/images/services/consumables.jpg", icon: "droplet" },
  { id: "consulting", image: "/images/services/consulting.jpg", icon: "lightbulb" },
]

// ============================================
// COMPANY STATS
// ============================================

export type CompanyStatKey = "years" | "installations" | "satisfaction" | "support"

export const companyStats: { value: number; suffix: string; labelKey: CompanyStatKey }[] = [
  { value: 25, suffix: "+", labelKey: "years" },
  { value: 500, suffix: "+", labelKey: "installations" },
  { value: 98, suffix: "%", labelKey: "satisfaction" },
  { value: 24, suffix: "/7", labelKey: "support" },
]

// ============================================
// NAVIGATION
// ============================================

export type NavKey = "home" | "technologies" | "industries" | "services" | "about" | "contact"

export const navigationLinks: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "technologies", href: "/technologies" },
  { key: "industries", href: "/industries" },
  { key: "services", href: "/services" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
]

export const technologyCategoryLinks: { category: TechnologyCategory; href: string }[] = [
  { category: "inkjet", href: "/technologies?category=inkjet" },
  { category: "laser", href: "/technologies?category=laser" },
  { category: "thermal", href: "/technologies?category=thermal" },
  { category: "print-apply", href: "/technologies?category=print-apply" },
  { category: "vision", href: "/technologies?category=vision" },
]

// ============================================
// HERO SLIDES
// ============================================

export interface HeroSlideRecord {
  id: "1" | "2" | "3"
  image?: string
  video?: string
  /** Extra dark scrim over the video in dark mode, where the overlay is a shadow. */
  videoDarkScrim?: boolean
  videoPanel?: string
  ctaHref: string
}

export const heroSlideRecords: HeroSlideRecord[] = [
  {
    id: "1",
    image: "/images/hero/herro.webp",
    ctaHref: "/technologies",
  },
  {
    id: "2",
    image: "/images/hero/hero-line-poster.webp",
    video: "/videos/hero/hero-line.mp4",
    videoDarkScrim: true,
    ctaHref: "/technologies",
  },
  {
    id: "3",
    image: "/images/hero/technician-poster.webp",
    video: "/videos/hero/technician-maintenance.mp4",
    ctaHref: "/services",
  },
]

// ============================================
// CONTACT
// ============================================

export const contactDetails = {
  phones: ["+201277794876", "+201227438215"],
  salesPhone: "+201227438215",
  whatsapp: "+201277794876",
  email: "sales@tgi-coding.com",
  facebook: "https://www.facebook.com/TecnoGroupInternational/",
  mapsQuery: "tecno+germany+int+cairo+egypt",
}

// ============================================
// CERTIFICATES
// ============================================

export const certificateRecords: { id: "2017" | "2021" | "2023-2024" | "2026-2027"; image: string }[] = [
  { id: "2017", image: "/images/certificates/2017.jpg" },
  { id: "2021", image: "/images/certificates/2021.jpg" },
  { id: "2023-2024", image: "/images/certificates/2023-2024.jpg" },
  { id: "2026-2027", image: "/images/certificates/2026-2027.jpg" },
]
