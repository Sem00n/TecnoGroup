"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ScrollReveal } from "@/components/animations"
import { buildProductCategories } from "@/lib/content"
import { useI18n } from "@/components/i18n/locale-provider"

export function ProductsShowcase() {
  const { messages, href } = useI18n()
  const m = messages.productsShowcase
  const productCategories = buildProductCategories(messages)

  const [activeCat, setActiveCat] = useState(productCategories[0].id)
  const [activeProductIndex, setActiveProductIndex] = useState(0)

  const category = productCategories.find((c) => c.id === activeCat) ?? productCategories[0]
  const product = category.products[activeProductIndex] ?? category.products[0]

  const handleCategoryChange = (id: string) => {
    setActiveCat(id as typeof activeCat)
    setActiveProductIndex(0)
  }

  return (
    <section id="products" className="relative py-24 overflow-hidden scroll-mt-24">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] gradient-radial-teal opacity-20" />

      <div className="relative container mx-auto px-6">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              {m.eyebrow}
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{m.title}</h2>
        </ScrollReveal>

        <div className="glass-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          {/* Sidebar: Categories */}
          <div
            role="tablist"
            aria-label={m.categoryLabel}
            className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCat === cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  "relative shrink-0 text-start px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap lg:whitespace-normal",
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
                key={`${activeCat}-${product.slug}`}
                href={href(`/products/${product.slug}`)}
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
                    loading="lazy"
                    decoding="async"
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
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
                  {m.viewProduct}
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                </span>
              </motion.a>
            </AnimatePresence>

            {/* Thumbnail filmstrip */}
            <div className="relative z-10 flex items-center gap-3 mt-10 overflow-x-auto max-w-full px-2">
              {category.products.map((item, index) => (
                <button
                  key={`${activeCat}-${item.slug}`}
                  onClick={() => setActiveProductIndex(index)}
                  aria-label={m.showProduct.replace("{name}", item.name)}
                  aria-pressed={index === activeProductIndex}
                  className={cn(
                    "relative shrink-0 size-16 md:size-20 rounded-2xl border flex items-center justify-center p-2 transition-all",
                    index === activeProductIndex
                      ? "border-primary bg-primary/5 scale-105"
                      : "border-border opacity-60 hover:opacity-100"
                  )}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.image}
                    alt={item.name}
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
