import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { buildServices } from "@/lib/content"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  CheckCircle,
  Wrench,
  Settings,
  Headphones,
  GraduationCap,
  Droplet,
  Lightbulb,
} from "lucide-react"
import { contactDetails } from "@/lib/data"
import { getMessages } from "@/lib/i18n"
import { isLocale, localePath } from "@/lib/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wrench: Wrench,
  settings: Settings,
  headphones: Headphones,
  "graduation-cap": GraduationCap,
  droplet: Droplet,
  lightbulb: Lightbulb,
}

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const m = getMessages(locale)

  return buildPageMetadata({
    locale,
    path: "/services",
    title: m.servicesPage.eyebrow,
    description: m.servicesPage.description,
    image: "/images/services/maintenance.jpg",
  })
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return null

  const messages = getMessages(locale)
  const m = messages.servicesPage
  const services = buildServices(messages)
  const contactHref = localePath(locale, "/contact")

  const highlights = [
    { value: m.statValues.response, label: m.statLabels.response },
    { value: m.statValues.fixRate, label: m.statLabels.fixRate },
    { value: m.statValues.availability, label: m.statLabels.availability },
    { value: m.statValues.genuineParts, label: m.statLabels.genuineParts },
  ]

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

                      <div className="absolute bottom-4 start-4">
                        <div className="size-14 rounded-xl bg-primary/90 flex items-center justify-center">
                          <Icon className="size-7 text-primary-foreground" aria-hidden="true" />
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
                        {service.features.slice(0, 3).map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="size-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                        {service.features.length > 3 && (
                          <li className="text-sm text-primary">
                            {messages.common.moreFeatures.replace(
                              "{count}",
                              String(service.features.length - 3)
                            )}
                          </li>
                        )}
                      </ul>

                      <Button asChild variant="outline" className="w-full group/btn">
                        <Link href={contactHref}>
                          {m.learnMore}
                          <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform rtl:-scale-x-100" />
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{m.whyTitle}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{m.whyCopy}</p>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="glass-card p-8 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2" dir="auto">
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
        <div className="absolute start-0 top-0 w-[600px] h-[600px] gradient-radial-teal opacity-40" />
        <div className="absolute end-0 bottom-0 w-[600px] h-[600px] gradient-radial-teal opacity-40" />

        <div className="relative container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">{m.helpTitle}</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              {m.helpCopy}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="glow-teal group">
                <Link href={contactHref}>
                  {m.requestService}
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`tel:${contactDetails.salesPhone}`}>
                  <Headphones className="size-4" aria-hidden="true" />
                  {m.callSupport}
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
