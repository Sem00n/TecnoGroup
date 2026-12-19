"use client"

import { buildCompanyStats } from "@/lib/content"
import { ScrollReveal, AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations"
import { useI18n } from "@/components/i18n/locale-provider"

export function StatsSection() {
  const { messages } = useI18n()
  const stats = buildCompanyStats(messages)

  return (
    <section className="relative py-20 bg-muted/30 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute start-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] gradient-radial-teal opacity-20" />
      <div className="absolute end-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] gradient-radial-teal opacity-20" />

      <div className="relative container mx-auto px-6">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center">
                <div
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2"
                  dir="ltr"
                >
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2.5} />
                </div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
