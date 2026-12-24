"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ScrollReveal } from "@/components/animations"
import { demoVideos } from "@/lib/videos"
import { DemoVideoCard } from "./demo-video-card"

/**
 * Homepage "In Action" slider. One list in lib/videos.ts drives it: add a clip
 * there and it becomes another slide. Nothing moves on its own; the track moves
 * only when the visitor drags, swipes or presses an arrow.
 */
export function VideoSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const measure = useCallback(() => {
    const track = trackRef.current
    const first = track?.firstElementChild as HTMLElement | null
    if (!track || !first) return null
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0") || 0
    return { track, step: first.offsetWidth + gap }
  }, [])

  const update = useCallback(() => {
    const measured = measure()
    if (!measured) return
    const { track, step } = measured
    const index = Math.min(
      demoVideos.length - 1,
      Math.max(0, Math.round(track.scrollLeft / step))
    )
    setActive(index)
    setAtStart(track.scrollLeft <= 4)
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4)
  }, [measure])

  useEffect(() => {
    update()
    const track = trackRef.current
    if (!track) return

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    track.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      track.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
      cancelAnimationFrame(frame)
    }
  }, [update])

  const step = useCallback(
    (direction: 1 | -1) => {
      const measured = measure()
      if (!measured) return
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
      measured.track.scrollBy({
        left: direction * measured.step,
        behavior: reduceMotion ? "auto" : "smooth",
      })
    },
    [measure]
  )

  if (demoVideos.length === 0) return null

  const multiple = demoVideos.length > 1

  return (
    <section id="in-action" className="relative py-24 bg-muted/20 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative container mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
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

        {multiple ? (
          <div className="mb-4 hidden items-center justify-end gap-3 md:flex">
            <button
              type="button"
              data-slider-prev
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous clip"
              className="flex size-11 items-center justify-center rounded-full glass transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-slider-next
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Next clip"
              className="flex size-11 items-center justify-center rounded-full glass transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div
          ref={trackRef}
          data-slider-track
          role="group"
          aria-label="In Action clips"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain rounded-xl pb-2 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-scrollbar]:hidden motion-reduce:[scroll-behavior:auto]"
        >
          {demoVideos.map((video, index) => (
            <div
              key={video.id}
              className="w-[86%] shrink-0 snap-start md:w-[calc(50%-0.75rem)]"
            >
              <DemoVideoCard video={video} active={index === active} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
