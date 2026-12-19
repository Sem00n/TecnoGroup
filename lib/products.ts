// Structural product data: slugs, model names, images, category.
// Tags and descriptions are copy and live in lib/i18n/messages; lib/content.ts
// merges them for the active language.

export type ProductCategoryId =
  | "continuous-inkjet"
  | "laser-systems"
  | "dod-inkjet"
  | "thermal-transfer"
  | "print-apply"
  | "hot-foil"

export interface ProductRecord {
  slug: string
  /** Manufacturer model name, kept in Latin script in both languages. */
  name: string
  image: string
  category: ProductCategoryId
}

export const productCategoryIds: ProductCategoryId[] = [
  "continuous-inkjet",
  "laser-systems",
  "dod-inkjet",
  "thermal-transfer",
  "print-apply",
  "hot-foil",
]

export const productRecords: ProductRecord[] = [
  // Continuous-Inkjet Systems
  { slug: "alphajet-mondo", name: "AlphaJet mondo", image: "/images/products/mondo.webp", category: "continuous-inkjet" },
  { slug: "alphajet-into", name: "AlphaJet into", image: "/images/products/into0.png", category: "continuous-inkjet" },
  { slug: "alphajet-5", name: "AlphaJet 5", image: "/images/products/AJ5.webp", category: "continuous-inkjet" },

  // Laser Systems
  { slug: "spa2-d-uv", name: "Spa2 D UV", image: "/images/products/spa2_d_uv.webp", category: "laser-systems" },
  { slug: "spa2-c", name: "Spa2 C", image: "/images/products/spa2c.webp", category: "laser-systems" },
  { slug: "spa2-d", name: "Spa2 D", image: "/images/products/spa2d.webp", category: "laser-systems" },
  { slug: "spa2-f", name: "Spa2 F", image: "/images/products/spa2f.webp", category: "laser-systems" },

  // DOD-Inkjet Systems
  { slug: "betajet-hrx-gs05-gs10", name: "betaJET HRX GS05 / GS10", image: "/images/products/betajet-hrx.webp", category: "dod-inkjet" },
  { slug: "betajet-mrx72e", name: "betaJET MRX72e", image: "/images/products/betajet-mrx.webp", category: "dod-inkjet" },

  // Thermal-Transfer Systems
  { slug: "ttml", name: "ttml", image: "/images/products/ttml.webp", category: "thermal-transfer" },
  { slug: "ttprint-inline", name: "ttPRINT-inline", image: "/images/products/ttprint-inline.webp", category: "thermal-transfer" },
  { slug: "ttprint-xs", name: "ttPRINT-xs", image: "/images/products/ttprint-xs.webp", category: "thermal-transfer" },

  // Print & Apply Systems
  { slug: "4pl-swipe", name: "4PL swipe", image: "/images/products/4PL swipe.webp", category: "print-apply" },
  { slug: "4pl-tamp", name: "4PL tamp", image: "/images/products/4PL tamp.webp", category: "print-apply" },
  { slug: "4pl-pallet", name: "4PL pallet", image: "/images/products/4plpallet.webp", category: "print-apply" },

  // Hot-Foil Systems
  { slug: "magno", name: "magno", image: "/images/products/hpdsystem-magno.webp", category: "hot-foil" },
  { slug: "moto", name: "moto", image: "/images/products/hpdsystem-moto.webp", category: "hot-foil" },
  { slug: "tr", name: "TR", image: "/images/products/hpdsystem-tr.webp", category: "hot-foil" },
  { slug: "vario", name: "vario", image: "/images/products/hpdsystem-vario.webp", category: "hot-foil" },
]

export function getProductHref(slug: string): string {
  return `/products/${slug}`
}
