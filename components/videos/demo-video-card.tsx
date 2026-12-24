"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Film, Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { captionFor, type DemoVideo } from "@/lib/videos"

/** Start fetching the clip a little before the card is actually on screen. */
const LOAD_MARGIN = "250px"
/** Fraction of the card that has to be visible before it plays. */
const PLAY_THRESHOLD = 0.45

interface DemoVideoCardProps {
  video: DemoVideo
  className?: string
}

export function DemoVideoCard({ video, className }: DemoVideoCardProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Nothing but the poster is fetched until the card is near the viewport.
  const [shouldLoad, setShouldLoad] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)

  useEffect(() => {
    const node = frameRef.current
    if (!node || shouldLoad) return
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: LOAD_MARGIN }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldLoad])

  // Play the muted loop while the card is on screen, pause it when it leaves.
  // Reduced-motion visitors get the poster and press play themselves.
  useEffect(() => {
    const node = frameRef.current
    const element = videoRef.current
    if (!node || !element || videoFailed) return
    if (typeof IntersectionObserver === "undefined") return

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    if (reduceMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting)
        if (visible) {
          // Muted is set on the element itself as well as in the markup: the
          // clip must never start with sound.
          element.muted = true
          element.play().catch(() => {
            /* autoplay refused - the poster stays, the button still works */
          })
        } else {
          element.pause()
        }
      },
      { threshold: PLAY_THRESHOLD }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldLoad, videoFailed])

  const toggle = useCallback(() => {
    const element = videoRef.current
    if (!element) return

    if (element.paused) {
      element.muted = true
      element.play().catch(() => setVideoFailed(true))
    } else {
      element.pause()
    }
  }, [])

  const caption = captionFor(video)

  return (
    <figure className={cn("glass-card overflow-hidden", className)}>
      <div
        ref={frameRef}
        className="relative aspect-video overflow-hidden bg-muted"
      >
        {/* Poster: the fallback that is always there. A blurred copy fills the
            frame so portrait phone clips are shown whole instead of cropped. */}
        {!posterFailed ? (
          <>
            <Image
              src={video.poster}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="scale-110 object-cover opacity-70 blur-xl"
              onError={() => setPosterFailed(true)}
            />
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-contain"
              onError={() => setPosterFailed(true)}
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-muted">
            <Film className="size-8 text-muted-foreground/60" />
          </div>
        )}

        {shouldLoad && !videoFailed ? (
          <video
            ref={videoRef}
            src={video.video}
            poster={posterFailed ? undefined : video.poster}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            aria-hidden="true"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              setVideoFailed(true)
              setIsPlaying(false)
            }}
            className={cn(
              "absolute inset-0 size-full object-contain transition-opacity duration-500",
              isPlaying ? "opacity-100" : "opacity-0"
            )}
          />
        ) : null}

        {/* Scrim keeps the title readable over any poster */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

        {video.industry ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-start p-4">
            <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
              {video.industry}
            </span>
          </div>
        ) : null}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
          <h3 className="text-lg font-semibold text-white">{video.title}</h3>
          {video.machine ? <p className="text-xs text-white/75">{video.machine}</p> : null}
        </div>

        {videoFailed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/50 text-white/85">
            <Film className="size-6" />
            <span className="text-xs">Clip unavailable</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={toggle}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
            className="group/play absolute inset-0 flex items-center justify-center rounded-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
          >
            <span
              className={cn(
                "pointer-events-none flex size-14 items-center justify-center rounded-full bg-black/40 ring-1 ring-white/50 backdrop-blur-sm transition-all duration-300 group-hover/play:scale-110 group-hover/play:bg-black/60",
                isPlaying && "opacity-0 group-hover/play:opacity-100 group-focus-visible/play:opacity-100"
              )}
            >
              {isPlaying ? (
                <Pause className="size-5 text-white" aria-hidden="true" />
              ) : (
                <Play className="size-5 translate-x-0.5 text-white" aria-hidden="true" />
              )}
            </span>
          </button>
        )}
      </div>

      <figcaption className="px-5 py-4 text-xs leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}
