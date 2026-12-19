"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { buildHeroSlides } from "@/lib/content"
import { cn } from "@/lib/utils"
import { useI18n } from "@/components/i18n/locale-provider"

export function HeroCarousel() {
  const { messages, href, dir } = useI18n()
  const m = messages.hero
  const heroSlides = buildHeroSlides(messages)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }, [heroSlides.length])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [heroSlides.length])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(nextSlide, 8000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const slide = heroSlides[currentSlide]

  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight

  return (
    <section className="relative h-[90vh] min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Images & Videos */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {slide.video && !slide.videoPanel ? (
            <>
              {/* Still image sits underneath: it is the poster and what light mode shows */}
              {slide.image ? (
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : null}

              <video
                key={slide.video}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={slide.image}
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={slide.video} type="video/mp4" />
              </video>

              {/* Extra scrim in dark, where the overlay is a shadow rather than a veil */}
              {slide.videoDarkScrim ? (
                <div className="absolute inset-0 hidden dark:block bg-black/40" />
              ) : null}
            </>
          ) : slide.image ? (
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority
            />
          ) : null}

          {/* Overlay Gradients: the horizontal scrim follows the reading direction */}
          <div className="absolute inset-0 scrim-x" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Video Panel (variant B) */}
      {slide.videoPanel ? (
        <div className="absolute end-6 xl:end-12 top-1/2 -translate-y-1/2 hidden lg:block w-[40%] max-w-[560px] z-10">
          <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-2xl bg-black">
            <video
              key={slide.videoPanel}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={slide.image}
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={slide.videoPanel} type="video/mp4" />
            </video>
          </div>
        </div>
      ) : null}

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Content */}
      <div className="relative container mx-auto px-6 h-full flex items-center">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Tagline */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-px w-12 bg-primary" />
                <span className="text-primary font-medium tracking-wider uppercase text-sm">
                  {slide.subtitle}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance"
              >
                {slide.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-xl"
              >
                {slide.description}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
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
              index === currentSlide
                ? "w-12 bg-primary"
                : "w-2 bg-white/30 hover:bg-white/50"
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
