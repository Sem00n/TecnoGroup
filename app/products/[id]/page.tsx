import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight, Phone, Quote } from "lucide-react"
import {
  getProduct,
  getProductCategoryLabel,
  getProductHref,
  getRelatedProducts,
  products,
} from "@/lib/products"

const PHONE_NUMBER = "+201227438215"

interface Props {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = getProduct(id)

  if (!product) {
    return { title: "Product Not Found" }
  }

  const categoryLabel = getProductCategoryLabel(product.category)
  const description =
    product.description ??
    `${product.name} (${product.tag}) from Tecno Germany International, exclusive distributor of Koenig & Bauer Coding in Egypt. Part of our ${categoryLabel} range.`

  return {
    title: product.name,
    description,
    alternates: { canonical: getProductHref(product.slug) },
    openGraph: {
      title: product.name,
      description,
      url: getProductHref(product.slug),
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: [product.image],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = getProduct(id)

  if (!product) {
    notFound()
  }

  const categoryLabel = getProductCategoryLabel(product.category)
  const relatedProducts = getRelatedProducts(product)

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <section className="relative py-6 border-b border-border">
        <div className="container mx-auto px-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link href="/#products" className="hover:text-foreground transition-colors">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li>{categoryLabel}</li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-foreground">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Product Hero */}
      <section className="relative py-12 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30" />

        <div className="relative container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Product Image */}
            <ScrollReveal direction="left">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted/20 border border-border flex items-center justify-center p-10">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={800}
                  height={600}
                  className="max-h-full w-auto object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </ScrollReveal>

            {/* Product Info */}
            <ScrollReveal direction="right">
              <div>
                <span className="inline-flex items-center px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full mb-6">
                  {categoryLabel}
                </span>

                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">
                  {product.name}
                </h1>
                <p className="text-xl text-primary font-medium mb-4">{product.tag}</p>

                {product.description && (
                  <p className="text-muted-foreground leading-relaxed mb-8 max-w-xl text-pretty">
                    {product.description}
                  </p>
                )}

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg" className="glow-teal group">
                    <Link href="/contact">
                      <Quote className="size-4" />
                      Request a Quote
                      <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={`tel:${PHONE_NUMBER}`}>
                      <Phone className="size-4" />
                      Call {PHONE_NUMBER}
                    </a>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="relative py-24 bg-muted/20 border-t border-border">
          <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-12">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">Related Products</h2>
              <p className="text-muted-foreground">
                More from our {categoryLabel} range
              </p>
            </ScrollReveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {relatedProducts.map((related) => (
                <StaggerItem key={related.slug}>
                  <Link href={getProductHref(related.slug)}>
                    <GlowCard className="glass-card h-full group cursor-pointer">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-muted/20 flex items-center justify-center p-6">
                        <Image
                          src={related.image}
                          alt={related.name}
                          width={400}
                          height={300}
                          className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-6">
                        <p className="text-xs uppercase tracking-wider text-primary mb-2">
                          {related.tag}
                        </p>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {related.name}
                        </h3>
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
              Interested in the {product.name}?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              Contact our team for pricing, availability and a demonstration.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="glow-teal group">
                <Link href="/contact">
                  Get a Quote
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`tel:${PHONE_NUMBER}`}>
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
