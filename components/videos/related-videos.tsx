import { DemoVideoCard } from "./demo-video-card"
import type { DemoVideo } from "@/lib/videos"

interface RelatedVideosProps {
  videos: DemoVideo[]
  heading?: string
  description?: string
}

/**
 * Clips embedded on an industry section or a technology page. Renders nothing
 * when no entry in lib/videos.ts points at that industry or technology.
 */
export function RelatedVideos({
  videos,
  heading = "In Action",
  description,
}: RelatedVideosProps) {
  if (videos.length === 0) return null

  return (
    <div className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px w-10 bg-primary" />
        <h3 className="text-primary font-medium tracking-wider uppercase text-sm">{heading}</h3>
      </div>

      <div
        className={
          videos.length > 1
            ? "grid grid-cols-1 md:grid-cols-2 gap-6"
            : "grid grid-cols-1 gap-6 max-w-3xl"
        }
      >
        {videos.map((video) => (
          <DemoVideoCard key={video.id} video={video} />
        ))}
      </div>

      {description ? (
        <p className="mt-4 text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}
