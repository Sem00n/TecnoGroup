"use client"
/*
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { ScrollReveal } from "@/components/animations"
import { testimonials } from "@/lib/data"
import { cn } from "@/lib/utils"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => setCurrentIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setCurrentIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */
    /*  <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gradient-radial-teal opacity-20" />

      <div className="relative container mx-auto px-6">
        {/* Header *//*
        <ScrollReveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              Testimonials
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            What Our Clients Say
          </h2>
        </ScrollReveal>

        {/* Testimonial Card *//*
      /*  <div className="max-w-4xl mx-auto">
          <div className="relative glass-card p-8 md:p-12">
            {/* Quote Icon *//*
           <div className="absolute -top-6 left-8 size-12 rounded-full bg-primary flex items-center justify-center">
              <Quote className="size-6 text-primary-foreground" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="pt-4"
              >
                <blockquote className="text-xl md:text-2xl leading-relaxed mb-8 text-pretty">
                  &ldquo;{testimonials[currentIndex].content}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{testimonials[currentIndex].name}</p>
                    <p className="text-muted-foreground">
                      {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation *//*
            <div className="absolute bottom-8 right-8 flex items-center gap-3">
              <button
                onClick={prev}
                className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={next}
                className="size-10 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          {/* Indicators *//*
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === currentIndex ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                )}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}*/
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { ScrollReveal } from "@/components/animations"// عدّل المسار حسب مكانه عندك
import { Radius } from "lucide-react"

const productCategories = [
  {
    id: "Continuous-Inkjet Systems",
    label: "Continuous-Inkjet Systems",
    products: [
      { name: "AlphaJet mondo", image: "/images/products/mondo.webp", link: " ", tag: "Compact & Reliable" },
      { name: "AlpaJet into", image: "/images/products/into0.png", link: "", tag: "Advanced Touch Control" },
      { name: "AlphaJet 5 ", image: "/images/products/AJ5.webp", link: "", tag: "High Performance" },
    ],
  },
  {
    id: "Laser Systems",
    label: "Laser Systems",
    products: [
      { name: "Spa2 D UV", image: " images/products/spa2_d_uv.webp", link:"", tag: "Entry Level" },
      { name: "Spa2 C", image: " images/products/spa2c.webp", link: "", tag: "Versatile Power" },
      { name: "Spa2 D", image: " /images/products/spa2d.webp", link: " ", tag: "Precision Marking" },
      { name: "Spa2 F", image: " images/products/spa2f.webp", link: " ", tag: "Industrial Grade" },
    ],
  },
  {
    id: "DOD-Inkjet Systems",
    label: "DOD-Inkjet Systems",
    products: [
      { name: "betaJET HRX GS05 / GS10", image: "/images/products/betajet-hrx.webp", link: "", tag: "Fine Marking" },
      { name: "betaJET MRX72e", image: "images/products/betajet-mrx.webp", link: "", tag: "Mid Power" },
      
    ],
  },
  {
    id: "Thermal-Transfer Systems",
    label: "Thermal-Transfer Systems",
    products: [
      { name: "ttml", image: " images/products/ttml.webp", link: "", tag: "Flexible Film Printing" },
      { name: "ttprint-inline", image: " images/products/ttprint-inline.webp", link: "", tag: "High Resolution" },
      { name: "ttprint-xs", image: " images/products/ttprint-xs.webp", link: "", tag: "High Speed Lines" },
    ],
  },
  
  {
    id: "Print & Apply Systems",
    label: "Print & Apply Systems",
    products: [
      { name: "4PL swipe", image: "  /images/products/4PL swipe.webp", link: "", tag: "Robust & Simple" },
      { name: "4PL tamp", image: " /images/products/4PL tamp.webp", link: "", tag: "Heavy Duty" },
      { name: "4pl pallet", image: " /images/products/4plpallet.webp", link: "", tag: "Multi-Line Coding" },
    ],
  },
  {
    id: "Hot-Foil Systems",
    label: "Hot-Foil Systems",
    products: [
      { name: "magno", image: " images/products/hpdsystem-magno.webp", link: "", tag: "Space Saving" },
      { name: "moto", image: " images/products/hpdsystem-moto.webp", link: "", tag: "Modular Design" },
      { name: "TR", image: "  /images/products/hpdsystem-tr.webp", link: "", tag: "High Definition" },
      { name: "vario", image: " images/products/hpdsystem-vario.webp", link: "", tag: "OEM Integration" },
    ],
  },
]
export function TestimonialsSection() {
  const [activeCat, setActiveCat] = useState(productCategories[0].id)
  const [activeProductIndex, setActiveProductIndex] = useState(0)

  const category = productCategories.find((c) => c.id === activeCat)!
  const product = category.products[activeProductIndex] ?? category.products[0]

  const handleCategoryChange = (id: string) => {
    setActiveCat(id)
    setActiveProductIndex(0)
  }

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] gradient-radial-teal opacity-20" />

      <div className="relative container mx-auto px-6">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              Products
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Explore Our Machines
          </h2>
        </ScrollReveal>

        <div className="glass-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          {/* Sidebar: Categories */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  "relative shrink-0 text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap lg:whitespace-normal",
                  activeCat === cat.id
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {activeCat === cat.id && (
                  <motion.div
                    layoutId="category-pill"
                    className="absolute inset-0 bg-primary rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {cat.label}
              </button>
            ))}
          </div>

          {/* Stage */}
          <div className="relative flex flex-col items-center">
            {/* Glow behind product */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[380px] h-[380px] gradient-radial-teal opacity-30 blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.a
                key={`${activeCat}-${product.name}`}
                href={product.link}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative size-56 md:size-72 flex items-center justify-center mb-6"
                >
                  {/* Rotating dashed ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border border-dashed border-primary/30"
                  />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="relative max-h-full max-w-full object-contain drop-shadow-2xl transition-transform group-hover:scale-105"
                  />
                </motion.div>

                <span className="text-primary text-xs font-medium tracking-wider uppercase mb-2">
                  {product.tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </motion.a>
            </AnimatePresence>

            {/* Thumbnail filmstrip */}
            <div className="relative z-10 flex items-center gap-3 mt-10 overflow-x-auto max-w-full px-2">
              {category.products.map((p, index) => (
                <button
                 /* key={p.name}*/
                 key={`${activeCat}-${p.name}-${index}`}
                  onClick={() => setActiveProductIndex(index)}
                  className={cn(
                    "relative shrink-0 size-16 md:size-20 rounded-2xl border flex items-center justify-center p-2 transition-all",
                    index === activeProductIndex
                      ? "border-primary bg-primary/5 scale-105"
                      : "border-border opacity-60 hover:opacity-100"
                  )}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain" 
                    
                 
                  />
                  {index === activeProductIndex && (
                    <motion.div
                      layoutId="thumb-indicator"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}