"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Zap, Target, Printer, Eye, Box } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { useI18n } from "@/components/i18n/locale-provider"
import type { TechnologyCategory } from "@/lib/data"

const categoryVisuals: {
  id: TechnologyCategory
  icon: React.ComponentType<{ className?: string }>
  image: string
  color: string
}[] = [
  { id: "inkjet", icon: Printer, image: "/images/categories/inkjet.jpg", color: "from-blue-500/20 to-cyan-500/20" },
  { id: "laser", icon: Zap, image: "/images/categories/laser.jpg", color: "from-orange-500/20 to-red-500/20" },
  { id: "thermal", icon: Target, image: "/images/categories/thermal.jpg", color: "from-green-500/20 to-emerald-500/20" },
  { id: "print-apply", icon: Box, image: "/images/categories/print-apply.jpg", color: "from-purple-500/20 to-pink-500/20" },
  { id: "vision", icon: Eye, image: "/images/categories/vision.jpg", color: "from-primary/20 to-accent/20" },
]

export function TechnologiesPreview() {
  const { messages, href } = useI18n()
  const m = messages.technologiesPreview

  const categories = categoryVisuals.map((visual) => ({
    ...visual,
    name: messages.data.categoryLabels[visual.id],
    description: m.categories[visual.id],
  }))

  return (
    <section id="tech" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-50" />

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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{m.description}</p>
        </ScrollReveal>

        {/* Categories Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.slice(0, 3).map((category) => (
            <StaggerItem key={category.id}>
              <Link href={href(`/technologies?category=${category.id}`)}>
                <GlowCard className="glass-card h-full group cursor-pointer">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60`} />
                    <div className="absolute bottom-4 start-4">
                      <div className="size-12 rounded-xl bg-background/80 backdrop-blur flex items-center justify-center">
                        <category.icon className="size-6 text-primary" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">{category.description}</p>
                    <div className="mt-4 flex items-center text-primary text-sm font-medium">
                      {m.learnMore}
                      <ArrowRight className="size-4 ms-2 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                    </div>
                  </div>
                </GlowCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Row */}
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {categories.slice(3).map((category) => (
            <StaggerItem key={category.id}>
              <Link href={href(`/technologies?category=${category.id}`)}>
                <GlowCard className="glass-card h-full group cursor-pointer">
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="relative w-full md:w-48 h-48 md:h-auto shrink-0 overflow-hidden rounded-t-lg md:rounded-s-lg md:rounded-tr-none">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60`} />
                    </div>
                    <div className="p-6 flex flex-col justify-center">
                      <div className="size-12 rounded-xl bg-muted flex items-center justify-center mb-4">
                        <category.icon className="size-6 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                      <div className="flex items-center text-primary text-sm font-medium">
                        {m.learnMore}
                        <ArrowRight className="size-4 ms-2 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <ScrollReveal className="text-center">
          <Button asChild size="lg" className="glow-teal group">
            <Link href={href("/technologies")}>
              {m.viewAll}
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
