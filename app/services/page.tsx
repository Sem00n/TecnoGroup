"use client"

import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { services } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Wrench, Settings, Headphones, GraduationCap, Droplet, Lightbulb } from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wrench: Wrench,
  settings: Settings,
  headphones: Headphones,
  "graduation-cap": GraduationCap,
  droplet: Droplet,
  lightbulb: Lightbulb,
}

export default function ServicesPage() {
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
                Our Services
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Complete Support for Your Operations
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From installation to ongoing maintenance, we provide comprehensive services to keep your production running at peak efficiency.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-24">
        <div className="absolute inset-0 gradient-mesh opacity-30" />

        <div className="relative container mx-auto px-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Wrench
              return (
                <StaggerItem key={service.id}>
                  <GlowCard className="glass-card h-full group">
                    <div className="relative h-48 overflow-hidden rounded-t-lg">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      
                      <div className="absolute bottom-4 left-4">
                        <div className="size-14 rounded-xl bg-primary/90 flex items-center justify-center">
                          <Icon className="size-7 text-primary-foreground" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {service.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="size-4 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                        {service.features.length > 3 && (
                          <li className="text-sm text-primary">
                            +{service.features.length - 3} more features
                          </li>
                        )}
                      </ul>

                      <Button asChild variant="outline" className="w-full group/btn">
                        <Link href="/contact">
                          Learn More
                          <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </GlowCard>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Support Highlights */}
      <section className="relative py-24 bg-muted/20">
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative container mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose Our Services?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              With decades of experience and manufacturer-certified technicians, we deliver unmatched service quality.
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "4h", label: "Average Response Time" },
              { value: "99.5%", label: "First-Time Fix Rate" },
              { value: "24/7", label: "Support Availability" },
              { value: "100%", label: "Genuine Parts Used" },
            ].map((stat, index) => (
              <StaggerItem key={index}>
                <div className="glass-card p-8 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20" />
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute left-0 top-0 w-[600px] h-[600px] gradient-radial-teal opacity-40" />
        <div className="absolute right-0 bottom-0 w-[600px] h-[600px] gradient-radial-teal opacity-40" />

        <div className="relative container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Need Immediate Assistance?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              Our technical support team is available around the clock to help resolve any issues and minimize downtime.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="glow-teal group">
                <Link href="/contact">
                  Request Service
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+201227438215">
                  <Headphones className="size-4" />
                  Call Support Now
                </a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
