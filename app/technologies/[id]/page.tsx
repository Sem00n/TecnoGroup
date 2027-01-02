import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { technologies, categoryLabels } from "@/lib/data"
import { getProductCategoryHrefForTechnology } from "@/lib/products"
import { videosForTechnology } from "@/lib/videos"
import { RelatedVideos } from "@/components/videos/related-videos"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, CheckCircle, Download, Phone, Mail, Settings } from "lucide-react"
import type { Metadata } from "next"

/** "printHeight" -> "Print height" */
function specLabel(key: string): string {
  const words = key.replace(/([A-Z])/g, " $1").trim().replace(/\s+/g, " ").toLowerCase()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return technologies.map((tech) => ({
    id: tech.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = technologies.find((t) => t.id === id)

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: product.name,
    description: product.description,
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params
  const product = technologies.find((t) => t.id === id)

  if (!product) {
    notFound()
  }

  // Get related products from same category
  const relatedProducts = technologies
    .filter((t) => t.category === product.category && t.id !== product.id)
    .slice(0, 3)

  const actionClips = videosForTechnology(product.id)

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <section className="relative py-6 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-foreground transition-colors">
              Technologies
            </Link>
            <span>/</span>
            <Link
              href={getProductCategoryHrefForTechnology(product.id)}
              className="hover:text-foreground transition-colors"
            >
              {categoryLabels[product.category]}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.shortName}</span>
          </div>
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
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full">
                    {categoryLabels[product.category]}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Product Info */}
            <ScrollReveal direction="right">
              <div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
                >
                  <ArrowLeft className="size-4" />
                  Back to machines
                </Link>

                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">{product.name}</h1>
                <p className="text-xl text-primary font-medium mb-6">{product.tagline}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <Button asChild className="glow-teal-sm group">
                    <Link href="/contact">
                      Request Quote
                      <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="group"> 
                    <Download className="size-4" />
                    Download Brochure
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href="tel:+201227438215" aria-label="Call us">
                      <Phone className="size-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href="mailto:sales@tgi-coding.com" aria-label="Email us">
                      <Mail className="size-4" />
                    </a>
                  </Button>
                </div>

                {/* Key Features */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Settings className="size-5 text-primary" />
                    Key Features
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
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
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center">Technical Specifications</h2>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {Object.entries(product.specifications).map(
              ([key, value]) =>
                value && (
                  <StaggerItem key={key}>
                    <div className="glass-card p-4 text-center h-full">
                      <p className="text-xs text-muted-foreground tracking-wide mb-2">
                        {specLabel(key)}
                      </p>
                      <p className="font-semibold text-primary">{value}</p>
                    </div>
                  </StaggerItem>
                )
            )}
          </StaggerContainer>
        </div>
      </section>

      {/* Applications Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 gradient-mesh opacity-20" />

        <div className="relative container mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center">Applications</h2>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {product.applications.map((app, index) => (
              <ScrollReveal key={index} delay={index * 0.05}>
                <span className="px-4 py-2 bg-muted rounded-full text-muted-foreground">
                  {app}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* In Action */}
      {actionClips.length > 0 && (
        <section className="relative py-16 bg-muted/20">
          <div className="container mx-auto px-6">
            <RelatedVideos videos={actionClips} />
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="relative py-24 bg-muted/20">
          <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">Related Products</h2>
              <p className="text-muted-foreground">
                Explore more {categoryLabels[product.category]} solutions
              </p>
            </ScrollReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {relatedProducts.map((related) => (
                <StaggerItem key={related.id}>
                  <Link href={`/technologies/${related.id}`}>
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
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {related.tagline}
                        </p>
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

        <div className="relative container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Interested in the {product.shortName}?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              Contact our experts for a personalized demonstration and competitive pricing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="glow-teal group">
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+201227438215">
                  <Phone className="size-4" />
                  Speak to an Expert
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