"use client"

import { companyStats } from "@/lib/data"
import { ScrollReveal, AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations"

export function StatsSection() {
  return (
    <section className="relative py-20 bg-muted/30 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] gradient-radial-teal opacity-20" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] gradient-radial-teal opacity-20" />

      <div className="relative container mx-auto px-6">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {companyStats.map((stat, index) => (
            <StaggerItem key={index}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                  />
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
