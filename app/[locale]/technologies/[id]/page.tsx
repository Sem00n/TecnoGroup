import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { buildTechnologies, getRelatedTechnologies, getTechnology } from "@/lib/content"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, CheckCircle, Download, Phone, Mail, Settings } from "lucide-react"
import { contactDetails, technologyRecords } from "@/lib/data"
import { getMessages } from "@/lib/i18n"
import { isLocale, localePath, locales } from "@/lib/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

interface PageProps {
  params: Promise<{ locale: string; id: string }>
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    technologyRecords.map((technology) => ({ locale, id: technology.id }))
  )
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params
  if (!isLocale(locale)) return {}

  const messages = getMessages(locale)
  const product = getTechnology(messages, decodeURIComponent(id))

  if (!product) {
    return { title: messages.technologyDetail.notFound }
  }

  return buildPageMetadata({
    locale,
    path: `/technologies/${product.id}`,
    title: product.name,
    description: product.description,
    image: product.image,
    imageAlt: product.name,
  })
}

export default async function TechnologyDetailPage({ params }: PageProps) {
  const { locale, id } = await params
  if (!isLocale(locale)) return null

  const messages = getMessages(locale)
  const m = messages.technologyDetail
  const product = getTechnology(messages, decodeURIComponent(id))

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedTechnologies(messages, product)
  const homeHref = localePath(locale, "/")
  const technologiesHref = localePath(locale, "/technologies")
  const categoryHref = localePath(locale, `/technologies?category=${product.category}`)
  const contactHref = localePath(locale, "/contact")

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <section className="relative py-6 border-b border-border">
        <div className="container mx-auto px-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href={homeHref} className="hover:text-foreground transition-colors">
                  {messages.common.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={technologiesHref} className="hover:text-foreground transition-colors">
                  {messages.common.technologies}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={categoryHref} className="hover:text-foreground transition-colors">
                  {product.categoryLabel}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">{product.shortName}</li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Product Hero */}
      <section className="relative py-12 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30" />

        <div className="relative container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <ScrollReveal direction="left">
              <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden">
                <Image src={product.image} alt={product.name} fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-6 start-6">
                  <span className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full">
                    {product.categoryLabel}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Product Info */}
            <ScrollReveal direction="right">
              <div>
                <Link
                  href={technologiesHref}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
                >
                  <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                  {m.backToTechnologies}
                </Link>

                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">{product.name}</h1>
                <p className="text-xl text-primary font-medium mb-6">{product.tagline}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <Button asChild className="glow-teal-sm group">
                    <Link href={contactHref}>
                      {m.requestQuote}
                      <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="group">
                    <Download className="size-4" aria-hidden="true" />
                    {m.downloadBrochure}
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`tel:${contactDetails.salesPhone}`} aria-label={messages.common.callUs}>
                      <Phone className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`mailto:${contactDetails.email}`} aria-label={messages.common.emailUs}>
                      <Mail className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>

                {/* Key Features */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Settings className="size-5 text-primary" aria-hidden="true" />
                    {m.keyFeatures}
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="relative py-16 bg-muted/20">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center">{m.specifications}</h2>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {product.specifications.map((spec) => (
              <StaggerItem key={spec.key}>
                <div className="glass-card p-4 text-center h-full">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                    {spec.label}
                  </p>
                  <p className="font-semibold text-primary" dir="auto">
                    {spec.value}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Applications Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 gradient-mesh opacity-20" />

        <div className="relative container mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center">{m.applications}</h2>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {product.applications.map((app, index) => (
              <ScrollReveal key={app} delay={index * 0.05}>
                <span className="px-4 py-2 bg-muted rounded-full text-muted-foreground">{app}</span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="relative py-24 bg-muted/20">
          <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">{m.relatedProducts}</h2>
              <p className="text-muted-foreground">
                {m.relatedSubtitle.replace("{category}", product.categoryLabel)}
              </p>
            </ScrollReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {relatedProducts.map((related) => (
                <StaggerItem key={related.id}>
                  <Link href={localePath(locale, `/technologies/${encodeURIComponent(related.id)}`)}>
                    <GlowCard className="glass-card h-full group cursor-pointer">
                      <div className="relative h-48 overflow-hidden rounded-t-lg">
                        <Image
                          src={related.image}
                          alt={related.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                          {related.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{related.tagline}</p>
                      </div>
                    </GlowCard>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20" />
        <div className="absolute inset-0 grid-pattern opacity-50" />

        <div className="relative container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              {m.interestedIn.replace("{name}", product.shortName)}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              {m.ctaCopy}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="glow-teal group">
                <Link href={contactHref}>
                  {m.getQuote}
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`tel:${contactDetails.salesPhone}`}>
                  <Phone className="size-4" aria-hidden="true" />
                  {m.speakToExpert}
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
