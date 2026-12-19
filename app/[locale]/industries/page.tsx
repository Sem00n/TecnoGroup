import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, Parallax } from "@/components/animations"
import { buildIndustries } from "@/lib/content"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Pill, Utensils, Sparkles, Car, Cpu, Building, AlertTriangle } from "lucide-react"
import { getMessages } from "@/lib/i18n"
import { isLocale, localePath } from "@/lib/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  pill: Pill,
  utensils: Utensils,
  sparkles: Sparkles,
  car: Car,
  cpu: Cpu,
  building: Building,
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
    path: "/industries",
    title: m.industriesPage.eyebrow,
    description: m.industriesPage.description,
    image: "/images/industries/food-beverage.jpg",
  })
}

export default async function IndustriesPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return null

  const messages = getMessages(locale)
  const m = messages.industriesPage
  const industries = buildIndustries(messages)
  const contactHref = localePath(locale, "/contact")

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
              <div
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-16`}
              >
                {/* Image */}
                <ScrollReveal direction={isEven ? "left" : "right"} className="w-full lg:w-1/2">
                  <Parallax speed={0.1}>
                    <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
                      <Image src={industry.image} alt={industry.name} fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                      {/* Industry Badge */}
                      <div className="absolute bottom-6 start-6">
                        <div className="flex items-center gap-3 glass px-4 py-3 rounded-xl">
                          <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center">
                            <Icon className="size-6 text-primary" aria-hidden="true" />
                          </div>
                          <span className="font-semibold text-lg">{industry.name}</span>
                        </div>
                      </div>
                    </div>
                  </Parallax>
                </ScrollReveal>

                {/* Content */}
                <ScrollReveal direction={isEven ? "right" : "left"} className="w-full lg:w-1/2">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{industry.name}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">{industry.description}</p>

                  {/* Challenges */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <AlertTriangle className="size-5 text-amber-500" aria-hidden="true" />
                      {m.challenges}
                    </h3>
                    <ul className="space-y-3">
                      {industry.challenges.map((challenge) => (
                        <li key={challenge} className="flex items-start gap-3 text-muted-foreground">
                          <div className="size-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="size-5 text-primary" aria-hidden="true" />
                      {m.solutions}
                    </h3>
                    <ul className="space-y-3">
                      {industry.solutions.map((solution) => (
                        <li key={solution} className="flex items-start gap-3 text-muted-foreground">
                          <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild className="glow-teal-sm group">
                    <Link href={contactHref}>
                      {m.discussNeeds}
                      <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                    </Link>
                  </Button>
                </ScrollReveal>
              </div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">{m.dontSeeTitle}</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              {m.dontSeeCopy}
            </p>
            <Button asChild size="lg" className="glow-teal group">
              <Link href={contactHref}>
                {m.contactTeam}
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
              </Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
