// ============================================
// PRINT IMAGE COST CALCULATOR
// ============================================
// Every number the calculator uses lives here. Nothing is hardcoded in the
// component. The two rates are the ones Koenig & Bauer use in their own CIJ
// print-cost calculator; change them here and the whole page follows.

export interface PrintCostConfig {
  /** Solvent cost per minute the printer runs, in `currency`. */
  solventPerMinute: number
  /** Ink cost per printed character, in `currency`. */
  inkPerChar: number
  /** Currency the two rates are in. */
  currency: { code: string; symbol: string }
  /** false hides the cost figure and its footnote; dates, text and preview keep working. */
  showCost: boolean
  /** Surface the preview prints on. */
  previewImage: string
  previewImageAlt: string
  /** Longest individual text accepted, in characters. */
  maxTextLength: number
}

export const printCostConfig: PrintCostConfig = {
  solventPerMinute: 0.000308,
  inkPerChar: 0.00000051,
  currency: { code: "EUR", symbol: "€" },
  showCost: true,
  // Neutral placeholder until we have a photo of our own can or bottle.
  previewImage: "/images/cost/can-lid.svg",
  previewImageAlt: "Can lid used to preview the printed date and text",
  maxTextLength: 50,
}
