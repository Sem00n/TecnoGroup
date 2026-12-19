"use client"

import { ScrollReveal } from "@/components/animations"
import { Award, Shield, CheckCircle, ChevronLeft, ChevronRight, ImageOff } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { buildCertificates } from "@/lib/content"
import { useI18n } from "@/components/i18n/locale-provider"

interface CertificateImageProps {
  src: string
  alt: string
  missingLabel: string
}

/**
 * Certificate image with a fallback card in the same 4:3 frame, so a missing
 * or broken file shows the expected path instead of an empty box.
 */
export function CertificateImage({ src, alt, missingLabel }: CertificateImageProps) {
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  // A broken image can fail before React hydrates, in which case onError never
  // reaches us. Check the already-loaded state once mounted as well.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true)
    }
  }, [src])

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center">
        <ImageOff className="size-7 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm font-semibold text-muted-foreground">{missingLabel}</p>
        <p className="text-xs text-muted-foreground/80 break-all leading-relaxed" dir="ltr">
          {src}
        </p>
      </div>
    )
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className="
        w-full
        h-full
        object-contain
        group-hover:scale-105
        transition-transform
        duration-500
      "
    />
  )
}

export function PartnerBadge() {
  const { messages, dir } = useI18n()
  const m = messages.partnerBadge
  const certificates = buildCertificates(messages)
  const carouselRef = useRef<HTMLDivElement>(null)

  const scrollCarousel = (direction: "previous" | "next") => {
    if (!carouselRef.current) return

    const scrollAmount = 380
    const forward = direction === "next"
    const sign = dir === "rtl" ? -1 : 1

    carouselRef.current.scrollBy({
      left: (forward ? scrollAmount : -scrollAmount) * sign,
      behavior: "smooth",
    })
  }

  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight

  return (
    <section className="relative py-20 border-y border-border bg-muted/20">
      <div className="container mx-auto px-6">
        {/* =========================
            Company Overview
        ========================== */}
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase mb-3">
              {m.whoWeAre}
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">{m.companyName}</h2>

            <p className="text-muted-foreground text-base md:text-lg leading-8">{m.intro1}</p>

            <p className="text-muted-foreground text-base md:text-lg leading-8 mt-4">{m.intro2}</p>
          </div>
        </ScrollReveal>

        {/* =========================
            Company Highlights
        ========================== */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {/* Distributor */}
            <div className="flex items-center gap-4">
              <div className="size-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Award className="size-8 text-primary" aria-hidden="true" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">{m.exclusiveDistributorOf}</p>

                <p className="text-xl font-bold">{m.koenigBauerCoding}</p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block h-12 w-px bg-border" />

            {/* Certifications Highlights */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="size-5 text-primary" aria-hidden="true" />

                <span className="text-sm">{m.isoCertified}</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="size-5 text-primary" aria-hidden="true" />

                <span className="text-sm">{m.authorizedService}</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* =========================
            Certifications Carousel
        ========================== */}
        <ScrollReveal>
          <div className="mt-20 pt-16 border-t border-border">
            {/* Section Heading */}
            <div className="text-center mb-10">
              <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase mb-3">
                {m.certificationsEyebrow}
              </p>

              <h3 className="text-3xl md:text-4xl font-bold">{m.certificationsTitle}</h3>
            </div>

            {/* Carousel Wrapper */}
            <div className="relative max-w-6xl mx-auto">
              {/* Previous Arrow */}
              <button
                type="button"
                onClick={() => scrollCarousel("previous")}
                aria-label={m.previousCertificates}
                className="
                  absolute
                  start-0
                  top-1/2
                  -translate-y-1/2
                  -translate-x-1/2
                  rtl:translate-x-1/2
                  z-10
                  size-11
                  rounded-full
                  border
                  border-border
                  bg-background
                  shadow-md
                  flex
                  items-center
                  justify-center
                  hover:bg-muted
                  transition-colors
                "
              >
                <PreviousIcon className="size-5" aria-hidden="true" />
              </button>

              {/* Certificates */}
              <div
                ref={carouselRef}
                className="
                  flex
                  gap-6
                  overflow-x-auto
                  scroll-smooth
                  snap-x
                  snap-mandatory
                  px-4
                  py-4
                  scrollbar-hide
                "
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                {certificates.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="
                      group
                      flex-none
                      w-[280px]
                      sm:w-[320px]
                      md:w-[350px]
                      snap-center
                      rounded-2xl
                      border
                      border-border
                      bg-background
                      p-4
                      shadow-sm
                      hover:shadow-xl
                      transition-all
                      duration-300
                    "
                  >
                    {/* Certificate Image */}
                    <div
                      className="
                        aspect-[4/3]
                        rounded-xl
                        overflow-hidden
                        bg-muted/30
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <CertificateImage
                        src={certificate.image}
                        alt={certificate.alt}
                        missingLabel={m.certificateMissing}
                      />
                    </div>

                    {/* Certificate Info */}
                    <div className="pt-5 text-center">
                      <h4 className="font-semibold text-lg">{certificate.title}</h4>

                      <p className="text-sm text-muted-foreground mt-1">{certificate.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Next Arrow */}
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label={m.nextCertificates}
                className="
                  absolute
                  end-0
                  top-1/2
                  -translate-y-1/2
                  translate-x-1/2
                  rtl:-translate-x-1/2
                  z-10
                  size-11
                  rounded-full
                  border
                  border-border
                  bg-background
                  shadow-md
                  flex
                  items-center
                  justify-center
                  hover:bg-muted
                  transition-colors
                "
              >
                <NextIcon className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Hint */}
            <p className="text-center text-xs text-muted-foreground mt-5 md:hidden">
              {m.swipeHint}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
