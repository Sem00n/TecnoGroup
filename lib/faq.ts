// ============================================
// FAQ DATA
// ============================================
// Answers are taken from the Koenig & Bauer Coding data sheets for the
// alphaJET range, as recorded with the machine specs in lib/products.ts
// (alphaJET mondo, alphaJET into, alphaJET 5 X-FP). No figures here that are
// not in those sheets, and no prices or service commitments.

export interface FaqItem {
  question: string
  answer: string
}

export const cijFaq: FaqItem[] = [
  {
    question: "Which inks are available for product marking?",
    answer:
      "The alphaJET into takes both pigmented and dye-based inks, and the alphaJET 5 X-FP is offered in Standard, High-Contrast and Special ink ranges. Ink and solvent come in one-litre bottles, and on the alphaJET mondo the bottles clip straight on and the printer identifies each consumable automatically.",
  },
  {
    question: "Does print quality hold as line speed rises?",
    answer:
      "Speed depends on what you print: the alphaJET 5 X-FP reaches up to 950 m/min, and up to 460 m/min when printing 2.5 mm characters, with the exact figure set by size, content and material. The alphaJET mondo runs up to 385 m/min and the alphaJET into up to 460 m/min at a 5 x 5 matrix, all at print heights from 0.8 to 15 mm.",
  },
  {
    question: "How does the alphaJET integrate with an existing line?",
    answer:
      "USB, Ethernet and RS 232 are standard and the printer is network-capable, with a potential-free alarm relay and digital I/O (4 in / 4 out on the mondo, 8 in / 4 out on the into and 5 X-FP) for the handshake with your line. The 5 X-FP adds two product sensor and encoder inputs and a remote connection, the print head takes a bending radius of at least 250 mm, and no compressed air is needed.",
  },
  {
    question: "What does maintenance and cleaning involve?",
    answer:
      "The ink circuit does much of it itself: integrated solvent recovery, automatic viscosity and ink level control on the alphaJET into, and automatic identification of consumables. Errors are reported in plain text on the touchscreen, and the print head has an integrated stroboscopic magnifier so the jet can be inspected while you diagnose.",
  },
  {
    question: "What surfaces and substrates does it print on?",
    answer:
      "Continuous inkjet prints straight onto the product or its packaging: text, dates, batch and serial numbers, barcodes, Data Matrix and QR codes, and logos, at 0.8 to 15 mm print height on the mondo and into, and 48 dots on the 5 X-FP. The ink is chosen to suit the surface, whether that is pigmented or dye-based, or one of the Standard, High-Contrast and Special ranges.",
  },
  {
    question: "What does the running cost depend on?",
    answer:
      "Consumption is mainly ink and solvent, which is why solvent recovery is built in: the mondo is specified for low solvent consumption, the into for efficient consumption figures, and the 5 X-FP uses RE-SOLVE Ultra. Because consumables come in one-litre bottles, consumption tracks how many codes you print and how large they are.",
  },
  {
    question: "How do I get a quote or a demo?",
    answer:
      "Tell us the line speed, the surface you print on and what has to be printed, and we will match it to the right alphaJET model. Use the contact page, call +201227438215, or email sales@tgi-coding.com and ask for a demonstration.",
  },
]
