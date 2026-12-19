"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ProductModal } from "@/components/technologies/product-modal"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { buildTechnologies, buildTechnologyFilters, type Technology } from "@/lib/content"
import type { TechnologyCategory } from "@/lib/data"
import { cn } from "@/lib/utils"
import { ArrowRight, Zap, Target, Printer, Eye, Box } from "lucide-react"
import { useI18n } from "@/components/i18n/locale-provider"

const categoryIcons: Record<TechnologyCategory, React.ComponentType<{ className?: string }>> = {
  inkjet: Printer,
  laser: Zap,
  thermal: Target,
  "print-apply": Box,
  vision: Eye,
}

export function TechnologiesContent() {
  const { messages, href } = useI18n()
  const m = messages.technologiesPage
  const searchParams = useSearchParams()
  const technologies = useMemo(() => buildTechnologies(messages), [messages])
  const categories = buildTechnologyFilters(messages)

  const initialCategory = searchParams.get("category") as TechnologyCategory | null

  const [activeCategory, setActiveCategory] = useState<TechnologyCategory | "all">(
    initialCategory && categories.find((c) => c.id === initialCategory) ? initialCategory : "all"
  )
  const [selectedProduct, setSelectedProduct] = useState<Technology | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTechnologies = useMemo(() => {
    if (activeCategory === "all") return technologies
    return technologies.filter((t) => t.category === activeCategory)
  }, [activeCategory, technologies])

  const openModal = (product: Technology) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedProduct(null), 300)
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative container mx-auto px-6">
          <ScrollReveal className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                {m.eyebrow}
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">{m.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              {m.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative py-8 border-y border-border bg-muted/20">
        <div className="container mx-auto px-6">
          <div
            className="flex items-center justify-center flex-wrap gap-2"
            role="group"
            aria-label={m.filterLabel}
          >
            {categories.map((category) => {
              const Icon = category.id !== "all" ? categoryIcons[category.id] : null
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={activeCategory === category.id}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {Icon && <Icon className="size-4" aria-hidden="true" />}
                  {category.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="relative py-24">
        <div className="absolute inset-0 gradient-mesh opacity-30" />

        <div className="relative container mx-auto px-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechnologies.map((product) => {
              const Icon = categoryIcons[product.category]
              return (
                <StaggerItem key={product.id}>
                  <GlowCard
                    className="glass-card h-full cursor-pointer group"
                    onClick={() => openModal(product)}
                  >
                    <div className="relative h-56 overflow-hidden rounded-t-lg">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                      <div className="absolute top-4 start-4 flex items-center gap-2">
                        <span className="px-2 py-1 text-xs font-medium bg-background/80 backdrop-blur rounded-full flex items-center gap-1.5">
                          <Icon className="size-3 text-primary" aria-hidden="true" />
                          {product.categoryLabel}
                        </span>
                      </div>

                      <div className="absolute bottom-4 end-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="size-10 rounded-full bg-primary flex items-center justify-center">
                          <ArrowRight className="size-5 text-primary-foreground rtl:-scale-x-100" aria-hidden="true" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-primary font-medium mb-3">{product.tagline}</p>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {product.specifications.slice(0, 2).map((spec) => (
                          <span
                            key={spec.key}
                            className="px-2 py-1 text-xs bg-muted rounded-full"
                            dir="auto"
                          >
                            {spec.value}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={href(`/technologies/${encodeURIComponent(product.id)}`)}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        {messages.common.learnMore}
                        <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                      </Link>
                    </div>
                  </GlowCard>
                </StaggerItem>
              )
            })}
          </StaggerContainer>

          {filteredTechnologies.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">{m.noResults}</p>
            </div>
          )}
        </div>
      </section>

      <ProductModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />

      <Footer />
    </main>
  )
}
