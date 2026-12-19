// Single source of truth for the product showcase (components/home/products-showcase.tsx)
// and the product detail pages (app/products/[id]/page.tsx).

export interface ProductCategory {
  id: string
  label: string
}

export const productCategoryList: ProductCategory[] = [
  { id: "continuous-inkjet", label: "Continuous-Inkjet Systems" },
  { id: "laser-systems", label: "Laser Systems" },
  { id: "dod-inkjet", label: "DOD-Inkjet Systems" },
  { id: "thermal-transfer", label: "Thermal-Transfer Systems" },
  { id: "print-apply", label: "Print & Apply Systems" },
  { id: "hot-foil", label: "Hot-Foil Systems" },
]

export interface Product {
  slug: string
  name: string
  tag: string
  image: string
  category: string
  /** Short description from the manufacturer's own material. Absent where no
   *  source covers this exact model yet. */
  description?: string
}

export const products: Product[] = [
  // Continuous-Inkjet Systems
  {
    slug: "alphajet-mondo",
    name: "AlphaJet mondo",
    tag: "Compact & Reliable",
    // Source: alphaJET mondo datasheet + product overview 2026 (Koenig & Bauer Coding)
    description:
      "Compact continuous-inkjet printer for non-pigmented inks. Up to 5 print lines at 32 pixels, speeds up to 780 m/min, an 8.4\" touchscreen and integrated solvent recovery.",
    image: "/images/products/mondo.webp",
    category: "continuous-inkjet",
  },
  {
    slug: "alphajet-into",
    name: "AlphaJet into",
    tag: "Advanced Touch Control",
    // Source: alphaJET into datasheet (Koenig & Bauer Coding)
    description:
      "Continuous-inkjet printer for pigmented and dye-based inks. Up to 5 print lines, up to 460 m/min, 1-litre ink and solvent bottles, integrated solvent recovery, no compressed air required.",
    image: "/images/products/into0.png",
    category: "continuous-inkjet",
  },
  {
    slug: "alphajet-5",
    name: "AlphaJet 5",
    tag: "High Performance",
    // Source: product overview 2026, alphaJET 5 row (Koenig & Bauer Coding)
    description:
      "Continuous-inkjet printer in SP, HS and HS-M versions. Speeds up to 1,300 m/min, pigmented or non-pigmented inks, Smart Start technology and RE-SOLVE Ultra solvent recovery.",
    image: "/images/products/AJ5.webp",
    category: "continuous-inkjet",
  },

  // Laser Systems
  {
    slug: "spa2-d-uv",
    name: "Spa2 D UV",
    tag: "Entry Level",
    // Source: product overview 2026, laser table (Koenig & Bauer Coding)
    description:
      "UV laser marking system in 5 W and 15 W versions, for permanent, smudge-proof marking at coding speeds up to 250 m/min.",
    image: "/images/products/spa2_d_uv.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-c",
    name: "Spa2 C",
    tag: "Versatile Power",
    // Source: product overview 2026, laser table (Koenig & Bauer Coding)
    description:
      "CO2 laser marking system in 10, 30 and 80 W versions, with a 90 or 0 degree beam path and coding speeds up to 250 m/min.",
    image: "/images/products/spa2c.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-d",
    name: "Spa2 D",
    tag: "Precision Marking",
    // Source: product overview 2026, laser table (Koenig & Bauer Coding)
    description:
      "YAG laser marking system in 6 W and 20 W versions, with a 90 or 0 degree beam path and coding speeds up to 250 m/min.",
    image: "/images/products/spa2d.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-f",
    name: "Spa2 F",
    tag: "Industrial Grade",
    image: "/images/products/spa2f.webp",
    category: "laser-systems",
  },

  // DOD-Inkjet Systems
  {
    slug: "betajet-hrx-gs05-gs10",
    name: "betaJET HRX GS05 / GS10",
    tag: "Fine Marking",
    // Source: product overview 2026, betaJET table (Koenig & Bauer Coding)
    description:
      "High-resolution piezo drop-on-demand inkjet printer. 72 mm print height, up to 250 m/min, 1440 dpi horizontal resolution, with 3 greyscales on the GS05 and 7 on the GS10.",
    image: "/images/products/betajet-hrx.webp",
    category: "dod-inkjet",
  },
  {
    slug: "betajet-mrx72e",
    name: "betaJET MRX72e",
    tag: "Mid Power",
    // Source: product overview 2026, betaJET table (Koenig & Bauer Coding)
    description:
      "Piezo drop-on-demand inkjet printer with a 72 mm print height, up to 110 m/min and 180 dpi, operated from a 7\" or 10\" touch display.",
    image: "/images/products/betajet-mrx.webp",
    category: "dod-inkjet",
  },

  // Thermal-Transfer Systems
  {
    slug: "ttml",
    name: "ttml",
    tag: "Flexible Film Printing",
    // Source: product overview 2026, thermal-transfer table (Koenig & Bauer Coding)
    description:
      "Thermal-transfer printer with multi-web printing, for coding several small products at once or large-surface prints such as ingredient lists, in 53, 107 and 128 mm widths.",
    image: "/images/products/ttml.webp",
    category: "thermal-transfer",
  },
  {
    slug: "ttprint-inline",
    name: "ttPRINT-inline",
    tag: "High Resolution",
    // Source: product overview 2026, thermal-transfer table (Koenig & Bauer Coding)
    description:
      "Thermal-transfer printer built for installation inside labelling and packaging machines. Print widths of 53, 107 and 128 mm, intermittent and continuous printing, exchange cassettes for quick foil changes.",
    image: "/images/products/ttprint-inline.webp",
    category: "thermal-transfer",
  },
  {
    slug: "ttprint-xs",
    name: "ttPRINT-xs",
    tag: "High Speed Lines",
    // Source: product overview 2026, thermal-transfer table (Koenig & Bauer Coding)
    description:
      "Compact thermal-transfer printer for intermittent printing, with a 53 x 40 mm print surface and speeds from 50 to 400 mm/s.",
    image: "/images/products/ttprint-xs.webp",
    category: "thermal-transfer",
  },

  // Print & Apply Systems
  {
    slug: "4pl-swipe",
    name: "4PL swipe",
    tag: "Robust & Simple",
    // Source: product overview 2026, 4PL applicators (Koenig & Bauer Coding)
    description:
      "Print-and-apply labeller that lays the label down in a linear movement, with a brush or roller pressing it onto the product, including curves and slight slopes.",
    image: "/images/products/4PL swipe.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-tamp",
    name: "4PL tamp",
    tag: "Heavy Duty",
    // Source: product overview 2026, 4PL applicators (Koenig & Bauer Coding)
    description:
      "Print-and-apply labeller that labels a product from one side, stationary or in motion. The all-electric E-Tamp version needs no compressed air.",
    image: "/images/products/4PL tamp.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-pallet",
    name: "4PL pallet",
    tag: "Multi-Line Coding",
    // Source: product overview 2026, 4PL applicators (Koenig & Bauer Coding)
    description:
      "Print-and-apply system for pallet labelling, applying labels from the front and from the side.",
    image: "/images/products/4plpallet.webp",
    category: "print-apply",
  },

  // Hot-Foil Systems
  {
    slug: "magno",
    name: "magno",
    tag: "Space Saving",
    // Source: product overview 2026, hpdSYSTEM table (Koenig & Bauer Coding)
    description:
      "Hot-foil printing mechanism with a 50 x 80 mm print surface that reaches the edge of the product, operated from a side button.",
    image: "/images/products/hpdsystem-magno.webp",
    category: "hot-foil",
  },
  {
    slug: "moto",
    name: "moto",
    tag: "Modular Design",
    // Source: product overview 2026, hpdSYSTEM (Koenig & Bauer Coding)
    description:
      "Hot-foil unit with a patented swivel print head for up to 8 characters, developed for marking tyres.",
    image: "/images/products/hpdsystem-moto.webp",
    category: "hot-foil",
  },
  {
    slug: "tr",
    name: "TR",
    tag: "High Definition",
    // Source: product overview 2026, hpdSYSTEM (Koenig & Bauer Coding)
    description:
      "Hot-foil unit with a rotating print head for up to 8 characters, developed for marking tyres.",
    image: "/images/products/hpdsystem-tr.webp",
    category: "hot-foil",
  },
  {
    slug: "vario",
    name: "vario",
    tag: "OEM Integration",
    // Source: product overview 2026, hpdSYSTEM table (Koenig & Bauer Coding)
    description:
      "Hot-foil cassette device with quick cycle times, up to 1,000 prints per minute, and foil cassettes that can be fitted outside the printing mechanism.",
    image: "/images/products/hpdsystem-vario.webp",
    category: "hot-foil",
  },
]

export interface ProductCategoryGroup extends ProductCategory {
  products: Product[]
}

// Categories in display order, each carrying its products.
export const productCategories: ProductCategoryGroup[] = productCategoryList.map(
  (category) => ({
    id: category.id,
    label: category.label,
    products: products.filter((product) => product.category === category.id),
  })
)

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getProductCategory(id: string): ProductCategory | undefined {
  return productCategoryList.find((category) => category.id === id)
}

export function getProductCategoryLabel(id: string): string {
  return getProductCategory(id)?.label ?? ""
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, limit)
}

export function getProductHref(slug: string): string {
  return `/products/${slug}`
}
