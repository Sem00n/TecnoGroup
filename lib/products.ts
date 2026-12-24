// Single source of truth for the product showcase (components/home/products-showcase.tsx)
// and the product detail pages (app/products/[id]/page.tsx).

export interface ProductCategory {
  id: string
  label: string
  /** Id of the matching entry in lib/data.ts `technologies`, used for the
   *  "technology overview" link on the machines page and the machine breadcrumb. */
  technologyId?: string
}

export const productCategoryList: ProductCategory[] = [
  { id: "continuous-inkjet", label: "Continuous-Inkjet Systems", technologyId: "alpha-jet" },
  { id: "laser-systems", label: "Laser Systems", technologyId: "laser-co2" },
  { id: "dod-inkjet", label: "DOD-Inkjet Systems", technologyId: "DOD-Inkjet Systems" },
  { id: "thermal-transfer", label: "Thermal-Transfer Systems", technologyId: "tto-ttprint" },
  { id: "print-apply", label: "Print & Apply Systems", technologyId: "print-apply-2000" },
  { id: "hot-foil", label: "Hot-Foil Systems", technologyId: "vision-verify" },
]

export interface ProductSpecRow {
  label: string
  value: string
}

export interface ProductSpecGroup {
  title: string
  rows: ProductSpecRow[]
}

export interface Product {
  slug: string
  name: string
  tag: string
  image: string
  category: string
  /** Short description from the manufacturer's own material. Absent where no
   *  source covers this exact model yet. */
  description?: string
  /** Full technical data, grouped. Only filled where a manufacturer datasheet
   *  covers the machine; a field the datasheet does not state is left out
   *  rather than guessed. */
  specs?: ProductSpecGroup[]
}

export const products: Product[] = [
  // Continuous-Inkjet Systems
  {
    slug: "alphajet-mondo",
    name: "alphaJET mondo",
    tag: "Compact & Reliable",
    // Source: alphaJET mondo technical data sheet (KBA-Metronic / Koenig & Bauer Coding)
    description:
      "Compact continuous-inkjet printer with up to 5 print lines at 32 pixels, an 8.4\" touchscreen, one-litre ink and solvent bottles and integrated solvent recovery.",
    image: "/images/products/mondo.webp",
    category: "continuous-inkjet",
    specs: [
      {
        title: "Print",
        rows: [
          { label: "Print lines", value: "Up to 5" },
          { label: "Print height", value: "0.8 - 15 mm (32 pixels)" },
          { label: "Max. speed", value: "385 m/min" },
          {
            label: "Text and codes",
            value: "Text, automatic time and date, consecutive numbering, barcodes, logos",
          },
          { label: "Fonts", value: "TrueType and a large selection of other fonts" },
        ],
      },
      {
        title: "Ink system",
        rows: [
          { label: "Bottles", value: "One-litre ink and solvent bottles, easily replaceable" },
          { label: "Solvent recovery", value: "Integrated, low solvent consumption" },
          { label: "Refilling", value: "Clip-on bottles" },
          { label: "Consumables", value: "Automatic identification (consumables management)" },
        ],
      },
      {
        title: "Interfaces",
        rows: [
          { label: "Standard", value: "USB, Ethernet, RS 232, network-capable" },
          { label: "Alarm relay", value: "Yes" },
          { label: "Digital I/O", value: "4 inputs / 4 outputs" },
        ],
      },
      {
        title: "Hardware",
        rows: [
          {
            label: "Dimensions (control unit)",
            value: "340 x 270 x 550 mm (incl. operating terminal)",
          },
          { label: "Dimensions (print head)", value: "40 x 40 x 145 mm (L x W x H)" },
          { label: "Housing", value: "Stainless steel, IP 65, no compressed air required" },
          { label: "Power supply", value: "86 - 264 V ±10 %, 50 - 60 Hz, max. 0.5 / 0.25 A" },
        ],
      },
      {
        title: "Environment",
        rows: [
          {
            label: "Temperature / humidity",
            value: "+5 to +40 °C; relative humidity max. 90 %, non-condensing",
          },
        ],
      },
      {
        title: "Operation",
        rows: [
          {
            label: "Display",
            value: "8.4\" TFT touchscreen, resistive and solvent-resistant, WYSIWYG interface",
          },
          { label: "User management", value: "User profiles, easy language changeover" },
          { label: "Error diagnosis", value: "Automatic, displayed in clear text" },
          { label: "Print head", value: "Integrated stroboscopic magnifying glass for ink-jet monitoring" },
          { label: "Print head bending radius", value: "At least 250 mm" },
        ],
      },
    ],
  },
  {
    slug: "alphajet-into",
    name: "alphaJET into",
    tag: "Advanced Touch Control",
    // Source: alphaJET into technical data sheet (KBA-Metronic / Koenig & Bauer Coding)
    description:
      "Continuous-inkjet printer for pigmented and dye-based inks. Up to 5 print lines, up to 460 m/min, one-litre ink and solvent bottles, integrated solvent recovery and no compressed air required.",
    image: "/images/products/into0.png",
    category: "continuous-inkjet",
    specs: [
      {
        title: "Print",
        rows: [
          { label: "Print lines", value: "Up to 5" },
          { label: "Print height", value: "0.8 - 15 mm (32 pixels)" },
          { label: "Max. speed", value: "460 m/min (5 x 5 matrix)" },
          {
            label: "Text and codes",
            value:
              "Text, time and date, numbering with autostop, text list, consecutive numbering, barcodes, Data Matrix codes, logos",
          },
          { label: "Fonts", value: "TrueType fonts; customised software optional" },
        ],
      },
      {
        title: "Ink system",
        rows: [
          { label: "Ink types", value: "Pigmented and dye-based inks" },
          { label: "Solvent recovery", value: "Integrated, efficient and ecological consumption figures" },
          { label: "Bottles", value: "One-litre ink and solvent bottles" },
          { label: "Compressed air", value: "Not required" },
        ],
      },
      {
        title: "Interfaces",
        rows: [
          { label: "Standard", value: "USB, Ethernet, RS 232, network-capable" },
          { label: "Alarm relay", value: "Potential-free, programmable" },
          { label: "Digital I/O", value: "8 inputs / 4 outputs" },
          { label: "Additional", value: "4-colour signal beacon, remote socket" },
        ],
      },
      {
        title: "Hardware",
        rows: [
          {
            label: "Dimensions (control unit)",
            value: "320 x 320 x 620 mm (incl. operating terminal)",
          },
          { label: "Dimensions (print head)", value: "40 x 40 x 145 mm (L x W x H)" },
          { label: "Housing", value: "Stainless steel, IP 65, no compressed air required" },
          { label: "Power supply", value: "86 - 264 V ±10 %, 50 - 60 Hz, max. 1.0 / 0.5 A" },
        ],
      },
      {
        title: "Environment",
        rows: [
          {
            label: "Temperature / humidity",
            value: "+5 to +40 °C; relative humidity max. 90 %, non-condensing",
          },
        ],
      },
      {
        title: "Operation",
        rows: [
          { label: "Error diagnosis", value: "Automatic, displayed in clear text" },
          {
            label: "Monitoring",
            value: "Ink return control, automatic viscosity and ink level control, remote print-error monitoring",
          },
          { label: "Print head", value: "Integrated stroboscopic magnifying glass for ink-jet monitoring" },
          { label: "Print head bending radius", value: "At least 250 mm" },
        ],
      },
    ],
  },
  {
    slug: "alphajet-5",
    name: "alphaJET 5 X-FP",
    tag: "High Performance",
    // Source: alphaJET 5 X-FP data sheet (Koenig & Bauer Coding)
    description:
      "Continuous-inkjet printer with a 55 µm nozzle and up to 48 dots of print height, up to 950 m/min, RE-SOLVE Ultra solvent recovery and a 10.4\" touchscreen that works through gloves.",
    image: "/images/products/AJ5.webp",
    category: "continuous-inkjet",
    specs: [
      {
        title: "Print",
        rows: [
          { label: "Model", value: "alphaJET 5 X-FP" },
          { label: "Nozzle size", value: "55 µm" },
          { label: "Print height max.", value: "48 dots" },
          { label: "Print speed max.", value: "Up to 950 m/min" },
          {
            label: "Print speed at 2.5 mm character width",
            value: "Up to 460 m/min (varies with size, content and material)",
          },
          {
            label: "Codes",
            value: "Barcodes, Data Matrix codes, QR codes, dot code, logos",
          },
          {
            label: "Fonts",
            value: "TrueType, Unicode, international character sets",
          },
        ],
      },
      {
        title: "Ink system",
        rows: [
          { label: "Ink variety", value: "Standard, High-Contrast, Special" },
          { label: "Solvent recovery", value: "RE-SOLVE Ultra" },
        ],
      },
      {
        title: "Interfaces",
        rows: [
          {
            label: "Standard",
            value: "Ethernet, RS 232, USB, alarm relay (potential free)",
          },
          { label: "Digital I/O", value: "8 inputs / 4 outputs" },
          { label: "Additional", value: "2x product sensor / encoder, remote connection" },
          { label: "Options", value: "Optional signal pole" },
        ],
      },
      {
        title: "Hardware",
        rows: [
          { label: "Dimensions (printer)", value: "620 x 320 x 321 mm (H x W x D)" },
          { label: "Dimensions (print head)", value: "190 x 47 x 40 mm (H x W x D)" },
          { label: "Weight", value: "23 kg (housing)" },
          { label: "Head cable", value: "4 m / 6 m (optional)" },
          { label: "Connection values", value: "110 - 230 V, ±10 %; 1 - 0.5 A" },
        ],
      },
      {
        title: "Environment",
        rows: [
          {
            label: "Temperature / humidity",
            value: "+5 to +45 °C; relative humidity max. 90 %, non-condensing",
          },
        ],
      },
      {
        title: "Operation and software",
        rows: [
          { label: "Display", value: "10.4\" touchscreen, glove operable" },
          {
            label: "Software",
            value:
              "Text creation, automatic time and date, counter with auto-stop, text list processing, shift marking, barcodes, Data Matrix, QR, dot code, logos, TrueType, Unicode",
          },
          {
            label: "Diagnosis",
            value: "Automatic plain-text diagnosis with categorisation, WYSIWYG print preview, consumable status",
          },
        ],
      },
    ],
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

export function getProductTechnologyHref(categoryId: string): string | undefined {
  const technologyId = getProductCategory(categoryId)?.technologyId
  return technologyId ? `/technologies/${encodeURIComponent(technologyId)}` : undefined
}

export function getProductsHref(categoryId?: string): string {
  return categoryId ? `/products#${categoryId}` : "/products"
}
