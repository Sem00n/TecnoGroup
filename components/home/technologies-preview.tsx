"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Zap, Target, Printer, Eye, Box } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { categoryLabels } from "@/lib/data"

const categories = [
  {
    id: "inkjet",
    href: "/products/technology/continuous-inkjet",
    name: categoryLabels.inkjet,
    description: "High-speed continuous coding for production lines",
    icon: Printer,
    image: "/images/categories/inkjet.jpg",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "laser",
    href: "/products/technology/laser-systems",
    name: categoryLabels.laser,
    description: "Permanent marking without consumables",
    icon: Zap,
    image: "/images/categories/laser.jpg",
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    id: "thermal",
    href: "/products/technology/thermal-transfer",
    name: categoryLabels.thermal,
    description: "High-resolution cartridge-based printing",
    icon: Target,
    image: "/images/categories/thermal.jpg",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: "print-apply",
    href: "/products/technology/print-apply",
    name: categoryLabels["print-apply"],
    description: "Automated labeling for logistics",
    icon: Box,
    image: "/images/categories/print-apply.jpg",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "vision",
    href: "/products/technology/hot-foil",
    name: categoryLabels.vision,
    description: "Hot-foil coding for labels and flexible film",
    icon: Eye,
    image: "/images/categories/vision.jpg",
    color: "from-primary/20 to-accent/20",
  },
]

export function TechnologiesPreview() {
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
              Our Technologies
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Industrial Coding Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From continuous inkjet to laser marking, we offer a complete range of coding and marking technologies for every application.
          </p>
        </ScrollReveal>

        {/* Categories Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.slice(0, 3).map((category) => (
            <StaggerItem key={category.id}>
              <Link href={category.href}>
                <GlowCard className="glass-card h-full group cursor-pointer">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60`} />
                    <div className="absolute bottom-4 left-4">
                      <div className="size-12 rounded-xl bg-background/80 backdrop-blur flex items-center justify-center">
                        <category.icon className="size-6 text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center text-primary text-sm font-medium">
                      Learn more
                      <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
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
              <Link href={category.href}>
                <GlowCard className="glass-card h-full group cursor-pointer">
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="relative w-full md:w-48 h-48 md:h-auto shrink-0 overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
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
                        <category.icon className="size-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {category.description}
                      </p>
                      <div className="flex items-center text-primary text-sm font-medium">
                        Learn more
                        <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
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
            <Link href="/products">
              View All Technologies
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}