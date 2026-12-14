"use client"

import { ScrollReveal } from "@/components/animations"
import { Award, Shield, CheckCircle, ChevronLeft, ChevronRight, ImageOff } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const certificates = [
  {
    title: "ISO 9001 Certification",
    description: "Quality Management System",
    image: "/images/certificates/2017.jpg",
  },
  {
    title: "Professional Certification",
    description: "Certified Partner",
    image: "/images/certificates/2021.jpg",
  },
   {
    title: "Authorized Service Certification",
    description: "Technical & After-Sales Support",
    image: "/images/certificates/2023-2024.jpg",
  },
  {
    title: "Authorized Service Certification",
    description: "Technical & After-Sales Support",
    image: "/images/certificates/2026-2027.jpg",
  },
  // Add more certificates here
  // {
  //   title: "Certificate Name",
  //   description: "Certificate Description",
  //   image: "/certificates/certificate-4.jpg",
  // },
]

interface CertificateImageProps {
  src: string
  alt: string
}

/**
 * Certificate image with a fallback card in the same 4:3 frame, so a missing
 * or broken file shows the expected path instead of an empty box.
 */
export function CertificateImage({ src, alt }: CertificateImageProps) {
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
        <p className="text-sm font-semibold text-muted-foreground">
          Certificate image missing
        </p>
        <p className="text-xs text-muted-foreground/80 break-all leading-relaxed">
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
  const carouselRef = useRef<HTMLDivElement>(null)

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return

    const scrollAmount = 380

    carouselRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    })
  }

  return (
    <section className="relative py-20 border-y border-border bg-muted/20">
      <div className="container mx-auto px-6">

        {/* =========================
            Company Overview
        ========================== */}
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">

            <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase mb-3">
              Who We Are
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Tecno Germany International
            </h2>

            <p className="text-muted-foreground text-base md:text-lg leading-8">
              Tecno Germany International (TGI) is a leading supplier of
              industrial marking and coding solutions, specializing in
              Continuous Ink Jet (CIJ), Thermal Ink Jet (TIJ), Laser marking
              systems, inks, and consumables.
            </p>

            <p className="text-muted-foreground text-base md:text-lg leading-8 mt-4">
              Established in 2004 with experience dating back to 1995, TGI
              provides reliable and cost-effective marking solutions,
              supported by experienced technical and after-sales teams across
              multiple manufacturing industries.
            </p>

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
                <Award className="size-8 text-primary" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Exclusive Distributor Of
                </p>

                <p className="text-xl font-bold">
                  Koenig & Bauer Coding
                </p>
              </div>
            </div>


            {/* Divider */}
            <div className="hidden md:block h-12 w-px bg-border" />


            {/* Certifications Highlights */}
            <div className="flex items-center gap-8">

              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="size-5 text-primary" />

                <span className="text-sm">
                  ISO 9001 Certified
                </span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="size-5 text-primary" />

                <span className="text-sm">
                  Authorized Service
                </span>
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
                Our Certifications
              </p>

              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Quality & Professional Standards
              </h3>

              <p className="text-muted-foreground max-w-2xl mx-auto leading-7">
                Our certifications reflect our commitment to quality,
                reliability, and maintaining high professional standards
                across our operations.
              </p>

            </div>


            {/* Carousel Wrapper */}
            <div className="relative max-w-6xl mx-auto">

              {/* Left Arrow */}
              <button
                type="button"
                onClick={() => scrollCarousel("left")}
                aria-label="Previous certificates"
                className="
                  absolute
                  left-0
                  top-1/2
                  -translate-y-1/2
                  -translate-x-1/2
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
                <ChevronLeft className="size-5" />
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

                {certificates.map((certificate, index) => (
                  <div
                    key={index}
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
                        alt={certificate.title}
                      />
                    </div>


                    {/* Certificate Info */}
                    <div className="pt-5 text-center">

                      <h4 className="font-semibold text-lg">
                        {certificate.title}
                      </h4>

                      <p className="text-sm text-muted-foreground mt-1">
                        {certificate.description}
                      </p>

                    </div>

                  </div>
                ))}

              </div>


              {/* Right Arrow */}
              <button
                type="button"
                onClick={() => scrollCarousel("right")}
                aria-label="Next certificates"
                className="
                  absolute
                  right-0
                  top-1/2
                  -translate-y-1/2
                  translate-x-1/2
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
                <ChevronRight className="size-5" />
              </button>

            </div>


            {/* Mobile Hint */}
            <p className="text-center text-xs text-muted-foreground mt-5 md:hidden">
              Swipe to view more certificates
            </p>

          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}