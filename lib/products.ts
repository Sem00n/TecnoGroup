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
  { id: "dod-inkjet", label: "DOD-Inkjet Systems", technologyId: "dod-inkjet" },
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
  /** Manufacturer brochure, served as a file from /public/brochures. */
  brochure?: {
    file: string
    label: string
    /** What the file actually is, shown under the download. */
    note: string
  }
}

export const products: Product[] = [
  // Continuous-Inkjet Systems
  {
    slug: "alphajet-mondo",
    name: "alphaJET mondo",
    tag: "Compact & Reliable",
    // Source: alphaJET mondo technical data sheet (KBA-Metronic / Koenig & Bauer Coding)
    description:
      "Compact continuous-inkjet printer: 5 print lines at 32 pixels, 8.4\" touchscreen, solvent recovery.",
    image: "/images/products/mondo.webp",
    category: "continuous-inkjet",
    // Manufacturer datasheet, 2 pages, downloaded 2026-12-29. KBA-Metronic is the
    // name Koenig & Bauer Coding used before the 2018 rebrand.
    brochure: {
      file: "/brochures/alphajet-mondo-en.pdf",
      label: "alphaJET mondo datasheet",
      note: "2 pages, PDF, 0.6 MB - KBA-Metronic / Koenig & Bauer Coding",
    },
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
      "Continuous-inkjet printer for pigmented and dye-based inks, up to 5 lines at 460 m/min.",
    image: "/images/products/into0.png",
    category: "continuous-inkjet",
    // Manufacturer datasheet, 2 pages, downloaded 2026-12-29. KBA-Metronic is the
    // name Koenig & Bauer Coding used before the 2018 rebrand.
    brochure: {
      file: "/brochures/alphajet-into-en.pdf",
      label: "alphaJET into datasheet",
      note: "2 pages, PDF, 0.3 MB - KBA-Metronic / Koenig & Bauer Coding",
    },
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
      "Continuous-inkjet printer with a 55 µm nozzle, 48 dots of print height and up to 950 m/min.",
    image: "/images/products/AJ5.webp",
    category: "continuous-inkjet",
    // K&B publish no single-model datasheet for the 5 X-FP; this is their alphaJET
    // range brochure (16 pages), which covers the alphaJET5 X. Downloaded 2026-12-29.
    brochure: {
      file: "/brochures/koenig-bauer-alphajet-en.pdf",
      label: "alphaJET series brochure",
      note: "16 pages, PDF, 1.5 MB - Koenig & Bauer Coding, covers the alphaJET5 X",
    },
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
      "UV laser marking system in 5 W and 15 W versions, at up to 250 m/min.",
    image: "/images/products/spa2_d_uv.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-c",
    name: "Spa2 C",
    tag: "Versatile Power",
    // Source: product overview 2026, laser table (Koenig & Bauer Coding)
    description:
      "CO2 laser marking system in 10, 30 and 80 W versions, at up to 250 m/min.",
    image: "/images/products/spa2c.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-d",
    name: "Spa2 D",
    tag: "Precision Marking",
    // Source: product overview 2026, laser table (Koenig & Bauer Coding)
    description:
      "YAG laser marking system in 6 W and 20 W versions, at up to 250 m/min.",
    image: "/images/products/spa2d.webp",
    category: "laser-systems",
  },
  {
    slug: "spa2-d-green",
    name: "Spa2 D Green",
    tag: "Green Wavelength",
    // Source: product overview 2026, laser table (Koenig & Bauer Coding), read 2026-12-29:
    // technology Green, 5 / 10 W, beam path 90 / 0, max. 250 m/min. The live laser page
    // lists the other four SPA2 models only. K&B publishes no separate photo for this
    // variant, so the SPA2 D housing shot is used.
    description:
      "Green laser marking system in 5 W and 10 W versions, at up to 250 m/min.",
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
      "High-resolution piezo printer: 72 mm print height, 250 m/min, 1440 dpi.",
    image: "/images/products/betajet-hrx.webp",
    category: "dod-inkjet",
  },
  {
    slug: "betajet-mrx72e",
    name: "betaJET MRX72e",
    tag: "Mid Power",
    // Source: product overview 2026, betaJET table (Koenig & Bauer Coding)
    description:
      "Piezo drop-on-demand printer: 72 mm print height, 110 m/min, 180 dpi.",
    image: "/images/products/betajet-mrx.webp",
    category: "dod-inkjet",
  },
  {
    slug: "betajet-tjxe",
    name: "betaJET TJXe",
    tag: "Compact Thermal",
    // Source: product overview 2026, betaJET table, and
    // coding.koenig-bauer.com/en/p/dod-inkjet-systems (both read 2026-12-29):
    // Thermal-DOD, print height 12.7 mm, max. 120 m/min, 300 - 600 dpi vertical,
    // 300 - 900 dpi horizontal, 1.7" HMI, 40 ml self-configuring ink cartridges.
    description:
      "Thermal-DOD inkjet printer: 12.7 mm print height, up to 120 m/min, 600 dpi.",
    image: "/images/products/betajet-tjx.webp",
    category: "dod-inkjet",
  },

  // Thermal-Transfer Systems
  {
    slug: "ttml",
    name: "ttml",
    tag: "Flexible Film Printing",
    // Source: product overview 2026, thermal-transfer table (Koenig & Bauer Coding)
    description:
      "Thermal-transfer printer for multi-web printing of small products or large surfaces.",
    image: "/images/products/ttml.webp",
    category: "thermal-transfer",
  },
  {
    slug: "ttprint-inline",
    name: "ttPRINT-inline",
    tag: "High Resolution",
    // Source: product overview 2026, thermal-transfer table (Koenig & Bauer Coding)
    description:
      "Thermal-transfer printer that sits inside labelling machines, with exchange cassettes.",
    image: "/images/products/ttprint-inline.webp",
    category: "thermal-transfer",
  },
  {
    slug: "ttprint-xs",
    name: "ttPRINT-xs",
    tag: "High Speed Lines",
    // Source: product overview 2026, thermal-transfer table (Koenig & Bauer Coding)
    description:
      "Compact thermal-transfer printer with a 53 x 40 mm print surface, 50 to 400 mm/s.",
    image: "/images/products/ttprint-xs.webp",
    category: "thermal-transfer",
  },

  // Print & Apply Systems
  {
    slug: "2pl",
    name: "2PL",
    tag: "Compact Entry",
    // Source: coding.koenig-bauer.com/en/p/print-apply-systems, read 2026-12-29.
    // K&B publishes no numeric table for the 2PL, so no figures are stated here.
    description:
      "Compact, cost-efficient entry into print & apply labelling for simple applications.",
    image: "/images/products/2pl.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-swipe",
    name: "4PL swipe",
    tag: "Robust & Simple",
    // Source: product overview 2026, 4PL applicators (Koenig & Bauer Coding)
    description:
      "Print-and-apply labeller that lays the label down in a linear movement, brush or roller.",
    image: "/images/products/4PL swipe.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-tamp",
    name: "4PL tamp",
    tag: "Heavy Duty",
    // Source: product overview 2026, 4PL applicators (Koenig & Bauer Coding)
    description:
      "Print-and-apply labeller for one side of a product; E-Tamp needs no compressed air.",
    image: "/images/products/4PL tamp.webp",
    category: "print-apply",
  },
  {
    slug: "4pl-pallet",
    name: "4PL pallet",
    tag: "Multi-Line Coding",
    // Source: product overview 2026, 4PL applicators (Koenig & Bauer Coding)
    description:
      "Print-and-apply system for pallet labelling, from the front and the side.",
    image: "/images/products/4plpallet.webp",
    category: "print-apply",
  },

  // Hot-Foil Systems
  {
    slug: "nano",
    name: "nano",
    tag: "Miniature",
    // Source: product overview 2026, hpdSYSTEM table, and
    // coding.koenig-bauer.com/en/p/hot-foil-systems (both read 2026-12-29):
    // print surface max. 15 x 30 mm, max. 500 prints/min, foil length 122 m,
    // foil feed 2 - 15 mm, print time 50 - 2000 ms, 50 - 200 C.
    description:
      "Miniature hot-foil device: 15 x 30 mm print surface, up to 500 prints per minute.",
    image: "/images/products/hpdsystem-nano.webp",
    category: "hot-foil",
  },
  {
    slug: "magno",
    name: "magno",
    tag: "Space Saving",
    // Source: product overview 2026, hpdSYSTEM table (Koenig & Bauer Coding)
    description:
      "Hot-foil printing mechanism with a 50 x 80 mm print surface that reaches the product edge.",
    image: "/images/products/hpdsystem-magno.webp",
    category: "hot-foil",
  },
  {
    slug: "moto",
    name: "moto",
    tag: "Modular Design",
    // Source: product overview 2026, hpdSYSTEM (Koenig & Bauer Coding)
    description:
      "Hot-foil unit with a swivel print head for up to 8 characters, for tyres.",
    image: "/images/products/hpdsystem-moto.webp",
    category: "hot-foil",
  },
  {
    slug: "tr",
    name: "TR",
    tag: "High Definition",
    // Source: product overview 2026, hpdSYSTEM (Koenig & Bauer Coding)
    description:
      "Hot-foil unit with a rotating print head for up to 8 characters, for tyres.",
    image: "/images/products/hpdsystem-tr.webp",
    category: "hot-foil",
  },
  {
    slug: "vario",
    name: "vario",
    tag: "OEM Integration",
    // Source: product overview 2026, hpdSYSTEM table (Koenig & Bauer Coding)
    description:
      "Hot-foil cassette device with up to 1,000 prints per minute and quick cycle times.",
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

/** A technology's own products page, listing just that technology's machines. */
export function getProductCategoryPageHref(categoryId: string): string {
  return `/products/technology/${categoryId}`
}

/** The products page for the technology with this id. */
export function getProductCategoryHrefForTechnology(technologyId: string): string {
  const category = productCategoryList.find((item) => item.technologyId === technologyId)
  return category ? getProductCategoryPageHref(category.id) : "/products"
}

export function getProductsHref(categoryId?: string): string {
  return categoryId ? `/products#${categoryId}` : "/products"
}
