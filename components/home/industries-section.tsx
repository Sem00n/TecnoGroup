"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Pill, Utensils, Sparkles, Car, Cpu, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { buildIndustries } from "@/lib/content"
import { useI18n } from "@/components/i18n/locale-provider"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  pill: Pill,
  utensils: Utensils,
  sparkles: Sparkles,
  car: Car,
  cpu: Cpu,
  building: Building,
}

export function IndustriesSection() {
  const { messages, href } = useI18n()
  const m = messages.industriesSection
  const industries = buildIndustries(messages)

  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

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

        {/* Industries Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {industries.map((industry) => {
            const Icon = iconMap[industry.icon] || Building
            return (
              <StaggerItem key={industry.id}>
                <Link href={href(`/industries#${industry.id}`)}>
                  <GlowCard className="glass-card h-full group cursor-pointer">
                    <div className="relative h-48 overflow-hidden rounded-t-lg">
                      <Image
                        src={industry.image}
                        alt={industry.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      <div className="absolute bottom-4 start-4 end-4">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-lg bg-primary/20 backdrop-blur flex items-center justify-center">
                            <Icon className="size-5 text-primary" aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                            {industry.name}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {industry.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {industry.solutions.slice(0, 2).map((solution) => (
                          <span
                            key={solution}
                            className="px-2 py-1 text-xs bg-muted rounded-full text-muted-foreground"
                          >
                            {solution}
                          </span>
                        ))}
                        {industry.solutions.length > 2 && (
                          <span className="px-2 py-1 text-xs bg-primary/10 rounded-full text-primary">
                            {messages.common.moreItems.replace(
                              "{count}",
                              String(industry.solutions.length - 2)
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </GlowCard>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* CTA */}
        <ScrollReveal className="text-center">
          <Button asChild variant="outline" size="lg" className="group">
            <Link href={href("/industries")}>
              {m.viewAll}
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
