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
  /** Industry label shown on the card. */
  industry: string
  /** Optional: matches an id in `industries`, so the clip also appears on that industry section. */
  industryId?: string
  /** Optional: matches an id in `technologies`, so the clip also appears on that product page. */
  technologyId?: string
  /** Machine shown under the title. */
  machine: string
  /** Poster image, shown before the clip loads and whenever it cannot. */
  poster: string
  /** The clip itself. Keep it under 1 MB. */
  video: string
  /** Visible caption under the clip. Falls back to "<machine> - <industry>". */
  caption?: string
}

export const demoVideos: DemoVideo[] = [
  {
    id: "placeholder-01",
    title: "Placeholder clip 01",
    industry: "Food & Beverage",
    industryId: "food-beverage",
    technologyId: "alpha-jet",
    machine: "Machine to be confirmed",
    poster: "/images/videos/placeholder-01.webp",
    video: "/videos/demo/placeholder-01.mp4",
    caption: "Placeholder clip - replace with the final footage.",
  },
  {
    id: "placeholder-02",
    title: "Placeholder clip 02",
    industry: "Pharmaceutical & Healthcare",
    industryId: "pharmaceutical",
    machine: "Machine to be confirmed",
    poster: "/images/videos/placeholder-02.webp",
    video: "/videos/demo/placeholder-02.mp4",
    caption: "Placeholder clip - replace with the final footage.",
  },
  {
    id: "placeholder-03",
    title: "Placeholder clip 03",
    industry: "Cosmetics & Personal Care",
    industryId: "cosmetics",
    machine: "Machine to be confirmed",
    poster: "/images/videos/placeholder-03.webp",
    video: "/videos/demo/placeholder-03.mp4",
    caption: "Placeholder clip - replace with the final footage.",
  },
  {
    id: "placeholder-04",
    title: "Placeholder clip 04",
    industry: "Automotive & Parts",
    industryId: "automotive",
    machine: "Machine to be confirmed",
    poster: "/images/videos/placeholder-04.webp",
    video: "/videos/demo/placeholder-04.mp4",
    caption: "Placeholder clip - replace with the final footage.",
  },
]

export function captionFor(video: DemoVideo): string {
  return video.caption ?? `${video.machine} - ${video.industry}`
}

/** Clips tagged for an industry section (`industries[].id`). */
export function videosForIndustry(industryId: string): DemoVideo[] {
  return demoVideos.filter((video) => video.industryId === industryId)
}

/** Clips tagged for a technology page (`technologies[].id`). */
export function videosForTechnology(technologyId: string): DemoVideo[] {
  return demoVideos.filter((video) => video.technologyId === technologyId)
}
