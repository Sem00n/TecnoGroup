"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { buildHeroSlides } from "@/lib/content"
import { cn } from "@/lib/utils"
import { useI18n } from "@/components/i18n/locale-provider"

const SLIDE_DURATION = 8000
const CROSSFADE_MS = 450

export function HeroCarousel() {
  const { messages, href, dir } = useI18n()
  const m = messages.hero
  const heroSlides = buildHeroSlides(messages)

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  // Slides whose video element has been mounted. The active slide and the next
  // one are warmed so the clip is buffered before it is ever on screen.
  const [mountedVideos, setMountedVideos] = useState<number[]>([])
  const [playingVideos, setPlayingVideos] = useState<number[]>([])
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({})
  // Content animates on slide changes, but the first slide is painted as-is so
  // the hero is never empty while the JavaScript bundle is still loading.
  const isFirstRender = useRef(true)

  const slideCount = heroSlides.length

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slideCount)
  }, [slideCount])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount)
  }, [slideCount])

  useEffect(() => {
    isFirstRender.current = false
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(nextSlide, SLIDE_DURATION)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  // Mount the current video and the one after it, and keep them mounted so a
  // slide change never restarts a download.
  useEffect(() => {
    const upcoming = [currentSlide, (currentSlide + 1) % slideCount]
    setMountedVideos((prev) => {
      const added = upcoming.filter(
        (index) =>
          (heroSlides[index]?.video || heroSlides[index]?.videoPanel) && !prev.includes(index)
      )
      return added.length ? [...prev, ...added] : prev
    })
  }, [currentSlide, heroSlides, slideCount])

  // Play only the slide that is on screen; the warmed one stays paused and buffered.
  useEffect(() => {
    for (const [key, video] of Object.entries(videoRefs.current)) {
      const index = Number(key)
      if (!video) continue
      if (index === currentSlide) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }
  }, [currentSlide, mountedVideos])

  const slide = heroSlides[currentSlide]

  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight

  return (
    <section
      className="relative h-[90vh] min-h-[600px] max-h-[900px] overflow-hidden"
      aria-roledescription="carousel"
    >
      {/*
        Every slide's still image is in the DOM from the first paint, stacked and
        cross-faded. A slide change never leaves the hero empty: the incoming
        still is already decoded and fades in over the outgoing one.
      */}
      <div className="absolute inset-0">
        {heroSlides.map((item, index) => {
          const isActive = index === currentSlide
          const isVideoMounted = mountedVideos.includes(index)
          const isVideoPlaying = playingVideos.includes(index)

          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity ease-out",
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              )}
              style={{ transitionDuration: `${CROSSFADE_MS}ms` }}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "low"}
                  className="object-cover"
                />
              ) : null}

              {item.video && !item.videoPanel && isVideoMounted ? (
                <video
                  ref={(element) => {
                    videoRefs.current[index] = element
                  }}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster={item.image}
                  onPlaying={() =>
                    setPlayingVideos((prev) => (prev.includes(index) ? prev : [...prev, index]))
                  }
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    isVideoPlaying ? "opacity-100" : "opacity-0"
                  )}
                >
                  <source src={item.video} type="video/mp4" />
                </video>
              ) : null}

              {/* Video panel (variant B): a framed clip beside the copy */}
              {item.videoPanel && isVideoMounted ? (
                <div className="absolute end-6 xl:end-12 top-1/2 -translate-y-1/2 hidden lg:block w-[40%] max-w-[560px] z-10">
                  <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-2xl bg-black">
                    <video
                      ref={(element) => {
                        videoRefs.current[index] = element
                      }}
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster={item.image}
                      onPlaying={() =>
                        setPlayingVideos((prev) => (prev.includes(index) ? prev : [...prev, index]))
                      }
                      className="absolute inset-0 h-full w-full object-cover"
                    >
                      <source src={item.videoPanel} type="video/mp4" />
                    </video>
                  </div>
                </div>
              ) : null}

              {/* Extra scrim in dark, where the overlay is a shadow rather than a veil */}
              {item.videoDarkScrim ? (
                <div className="absolute inset-0 hidden dark:block bg-black/40" />
              ) : null}
            </div>
          )
        })}
      </div>

      {/* Overlay Gradients: the horizontal scrim follows the reading direction */}
      <div className="absolute inset-0 scrim-x" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Content */}
      <div className="relative container mx-auto px-6 h-full flex items-center">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={isFirstRender.current ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              {/* Tagline */}
              <motion.div
                initial={isFirstRender.current ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: isFirstRender.current ? 0 : 0.1 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary font-medium tracking-wider uppercase text-sm">
                  {slide.subtitle}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={isFirstRender.current ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isFirstRender.current ? 0 : 0.15 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance"
              >
                {slide.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={isFirstRender.current ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isFirstRender.current ? 0 : 0.2 }}
                className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-xl"
              >
                {slide.description}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={isFirstRender.current ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: isFirstRender.current ? 0 : 0.25 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Button asChild size="lg" className="glow-teal group">
                  <Link href={href(slide.cta.href)}>
                    {slide.cta.label}
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg">
                  <Link href={href("/contact")}>{messages.common.contactSales}</Link>
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute end-6 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <button
          onClick={prevSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="size-12 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors"
          aria-label={m.previousSlide}
        >
          <PreviousIcon className="size-6" aria-hidden="true" />
        </button>

        <button
          onClick={nextSlide}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="size-12 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors"
          aria-label={m.nextSlide}
        >
          <NextIcon className="size-6" aria-hidden="true" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
        {heroSlides.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              index === currentSlide ? "w-12 bg-primary" : "w-2 bg-white/30 hover:bg-white/50"
            )}
            aria-label={m.goToSlide.replace("{number}", String(index + 1))}
            aria-current={index === currentSlide ? "true" : undefined}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 start-6 flex items-center gap-3"
      >
        <div className="flex flex-col items-center">
          <span className="text-xs text-muted-foreground mb-2 [writing-mode:vertical-lr] rotate-180">
            {m.scroll}
          </span>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
