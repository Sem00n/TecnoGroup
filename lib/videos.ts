// ============================================
// DEMO VIDEOS ("IN ACTION") DATA
// ============================================
// Adding a clip means adding one entry here plus its two files:
//
//   public/videos/demo/<name>.mp4     6-10 s, muted, H.264, under 1 MB
//   public/images/videos/<name>.webp  poster frame, ~960 px wide, compressed
//
// Nothing else changes: the homepage section reads this list, and the industry
// and technology pages pick a clip up through `industryId` / `technologyId`.
// A missing file degrades to the poster with a "clip unavailable" note.

export interface DemoVideo {
  id: string
  /** Card heading. */
  title: string
  /** Industry label shown on the card. Leave out when the footage does not show it. */
  industry?: string
  /** Optional: matches an id in `industries`, so the clip also appears on that industry section. */
  industryId?: string
  /** Optional: matches an id in `technologies`, so the clip also appears on that product page. */
  technologyId?: string
  /** Machine shown under the title. Leave out when it cannot be read off the footage. */
  machine?: string
  /** Poster image, shown before the clip loads and whenever it cannot. */
  poster: string
  /** The clip itself. Keep it under 1 MB. */
  video: string
  /** Visible caption under the clip. Falls back to "<machine> - <industry>". */
  caption?: string
}

export const demoVideos: DemoVideo[] = [
  {
    id: "glass-bottle-line",
    title: "Glass bottle line",
    industry: "Food & Beverage",
    industryId: "food-beverage",
    technologyId: "alpha-jet",
    machine: "alphaJET",
    poster: "/images/videos/glass-bottle-line.webp",
    video: "/videos/demo/glass-bottle-line.mp4",
    caption: "Date and time printed on a 240 ml glass bottle.",
  },
  {
    id: "flow-wrapper-line",
    title: "Flow-wrapper line",
    industry: "Food & Beverage",
    industryId: "food-beverage",
    technologyId: "alpha-jet",
    machine: "alphaJET",
    poster: "/images/videos/flow-wrapper-line.webp",
    video: "/videos/demo/flow-wrapper-line.mp4",
    caption: "Code printed across a flow-wrapped bar.",
  },
  {
    id: "water-bottle-line",
    title: "Water bottle line",
    industry: "Food & Beverage",
    industryId: "food-beverage",
    technologyId: "alpha-jet",
    machine: "alphaJET",
    poster: "/images/videos/water-bottle-line.webp",
    video: "/videos/demo/water-bottle-line.mp4",
    caption: "Bottles passing the print head on the conveyor.",
  },
  {
    id: "print-head-bottle-line",
    title: "Print head on a bottle line",
    poster: "/images/videos/print-head-bottle-line.webp",
    video: "/videos/demo/print-head-bottle-line.mp4",
    caption: "Print head over a line of green bottles.",
  },
]

export function captionFor(video: DemoVideo): string {
  if (video.caption) return video.caption
  return [video.machine, video.industry].filter(Boolean).join(" - ")
}

/** Clips tagged for an industry section (`industries[].id`). */
export function videosForIndustry(industryId: string): DemoVideo[] {
  return demoVideos.filter((video) => video.industryId === industryId)
}

/** Clips tagged for a technology page (`technologies[].id`). */
export function videosForTechnology(technologyId: string): DemoVideo[] {
  return demoVideos.filter((video) => video.technologyId === technologyId)
}
