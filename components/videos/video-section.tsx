import { ScrollReveal } from "@/components/animations"
import { demoVideos } from "@/lib/videos"
import { DemoVideoCard } from "./demo-video-card"

/**
 * Homepage "In Action" section: every entry in `demoVideos`, two up on desktop
 * and one up on mobile. Add a clip in lib/videos.ts and it shows up here.
 */
export function VideoSection() {
  if (demoVideos.length === 0) return null

  return (
    <section id="in-action" className="relative py-24 bg-muted/20 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative container mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              On the Line
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">In Action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Short clips of coding and marking systems running on production lines.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {demoVideos.map((video) => (
            <DemoVideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  )
}
