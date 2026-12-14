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
}

export const products: Product[] = [
  // Continuous-Inkjet Systems
  {
    slug: "alphajet-mondo",
    name: "AlphaJet mondo",
    tag: "Compact & Reliable",
    image: "/images/products/mondo.webp",
    category: "continuous-inkjet",
  },
  {
    slug: "alphajet-into",
    name: "AlphaJet into",
    tag: "Advanced Touch Control",
    image: "/images/products/into0.png",
    category: "continuous-inkjet",
  },
  {
    slug: "alphajet-5",
    name: "AlphaJet 5",
    tag: "High Performance",
    image: "/images/products/AJ5.webp",
    category: "continuous-inkjet",
  },

  // Laser Systems
  {
    slug: "spa2-d-uv",
    name: "Spa2 D UV",
    tag: "Entry Level",
    image: "/images/products/spa2_d_uv.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-c",
    name: "Spa2 C",
    tag: "Versatile Power",
    image: "/images/products/spa2c.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-d",
    name: "Spa2 D",
    tag: "Precision Marking",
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
    image: "/images/products/betajet-hrx.webp",
    category: "dod-inkjet",
  },
  {
    slug: "betajet-mrx72e",
    name: "betaJET MRX72e",
    tag: "Mid Power",
    image: "/images/products/betajet-mrx.webp",
    category: "dod-inkjet",
  },

  // Thermal-Transfer Systems
  {
    slug: "ttml",
    name: "ttml",
    tag: "Flexible Film Printing",
    image: "/images/products/ttml.webp",
    category: "thermal-transfer",
  },
  {
    slug: "ttprint-inline",
    name: "ttPRINT-inline",
    tag: "High Resolution",
    image: "/images/products/ttprint-inline.webp",
    category: "thermal-transfer",
  },
  {
    slug: "ttprint-xs",
    name: "ttPRINT-xs",
    tag: "High Speed Lines",
    image: "/images/products/ttprint-xs.webp",
    category: "thermal-transfer",
  },

  // Print & Apply Systems
  {
    slug: "4pl-swipe",
    name: "4PL swipe",
    tag: "Robust & Simple",
    image: "/images/products/4PL swipe.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-tamp",
    name: "4PL tamp",
    tag: "Heavy Duty",
    image: "/images/products/4PL tamp.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-pallet",
    name: "4PL pallet",
    tag: "Multi-Line Coding",
    image: "/images/products/4plpallet.webp",
    category: "print-apply",
  },

  // Hot-Foil Systems
  {
    slug: "magno",
    name: "magno",
    tag: "Space Saving",
    image: "/images/products/hpdsystem-magno.webp",
    category: "hot-foil",
  },
  {
    slug: "moto",
    name: "moto",
    tag: "Modular Design",
    image: "/images/products/hpdsystem-moto.webp",
    category: "hot-foil",
  },
  {
    slug: "tr",
    name: "TR",
    tag: "High Definition",
    image: "/images/products/hpdsystem-tr.webp",
    category: "hot-foil",
  },
  {
    slug: "vario",
    name: "vario",
    tag: "OEM Integration",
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
