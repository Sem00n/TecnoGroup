"use client"

import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard, Parallax } from "@/components/animations"
import { industries } from "@/lib/data"
import { videosForIndustry } from "@/lib/videos"
import { RelatedVideos } from "@/components/videos/related-videos"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Pill, Utensils, Sparkles, Car, Cpu, Building, AlertTriangle } from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  pill: Pill,
  utensils: Utensils,
  sparkles: Sparkles,
  car: Car,
  cpu: Cpu,
  building: Building,
}

export default function IndustriesPage() {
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
                Industries We Serve
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Solutions for Every Sector
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From pharmaceutical serialization to automotive traceability, we deliver tailored coding solutions that meet your industry&apos;s unique requirements.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries Sections */}
      {industries.map((industry, index) => {
        const Icon = iconMap[industry.icon] || Building
        const isEven = index % 2 === 0

        return (
          <section
            key={industry.id}
            id={industry.id}
            className={`relative py-24 overflow-hidden ${isEven ? "" : "bg-muted/20"}`}
          >
            {isEven && <div className="absolute inset-0 gradient-mesh opacity-30" />}
            
            <div className="relative container mx-auto px-6">
              <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-16`}>
                {/* Image */}
                <ScrollReveal
                  direction={isEven ? "left" : "right"}
                  className="w-full lg:w-1/2"
                >
                  <Parallax speed={0.1}>
                    <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
                      <Image
                        src={industry.image}
                        alt={industry.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                      
                      {/* Industry Badge */}
                      <div className="absolute bottom-6 left-6">
                        <div className="flex items-center gap-3 glass px-4 py-3 rounded-xl">
                          <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <span className="font-semibold text-lg">{industry.name}</span>
                        </div>
                      </div>
                    </div>
                  </Parallax>
                </ScrollReveal>

                {/* Content */}
                <ScrollReveal
                  direction={isEven ? "right" : "left"}
                  className="w-full lg:w-1/2"
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{industry.name}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {industry.description}
                  </p>

                  {/* Challenges */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <AlertTriangle className="size-5 text-amber-500" />
                      Industry Challenges
                    </h3>
                    <ul className="space-y-3">
                      {industry.challenges.map((challenge, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                          <div className="size-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="size-5 text-primary" />
                      Our Solutions
                    </h3>
                    <ul className="space-y-3">
                      {industry.solutions.map((solution, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild className="glow-teal-sm group">
                    <Link href="/contact">
                      Discuss Your Needs
                      <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </ScrollReveal>
              </div>

              <RelatedVideos videos={videosForIndustry(industry.id)} />
            </div>
          </section>
        )
      })}

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20" />
        <div className="absolute inset-0 grid-pattern opacity-50" />

        <div className="relative container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Don&apos;t See Your Industry?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              We serve many more sectors. Contact our experts to discuss your specific coding and marking requirements.
            </p>
            <Button asChild size="lg" className="glow-teal group">
              <Link href="/contact">
                Contact Our Team
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
