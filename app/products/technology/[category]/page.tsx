import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight } from "lucide-react"
import {
  productCategories,
  getProductCategory,
  getProductCategoryPageHref,
  getProductHref,
  getProductTechnologyHref,
} from "@/lib/products"

interface Props {
  params: Promise<{ category: string }>
}

export function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: id } = await params
  const category = getProductCategory(id)

  if (!category) {
    return { title: "Technology Not Found" }
  }

  return {
    title: category.label,
    description: `Every ${category.label} machine Tecno Germany International supplies in Egypt, with the manufacturer's technical data.`,
    alternates: { canonical: getProductCategoryPageHref(category.id) },
  }
}

export default async function TechnologyProductsPage({ params }: Props) {
  const { category: id } = await params
  const category = productCategories.find((item) => item.id === id)

  if (!category) {
    notFound()
  }

  const technologyHref = getProductTechnologyHref(category.id)

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />

        <div className="relative container mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-4" /></li>
              <li>
                <Link href="/products" className="hover:text-foreground transition-colors">Products</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-4" /></li>
              <li aria-current="page" className="text-foreground font-medium">{category.label}</li>
            </ol>
          </nav>

          <ScrollReveal className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                Technology
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-5 text-balance">{category.label}</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              {category.products.length}{" "}
              {category.products.length === 1 ? "machine" : "machines"} in this range.
              Open any machine for its full technical data.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {technologyHref && (
                <Button asChild size="lg" className="glow-teal group">
                  <Link href={technologyHref}>
                    Technology overview
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline" size="lg">
                <Link href="/products">All machines</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Machines in this technology */}
      <section className="relative py-14 md:py-16 border-t border-border bg-muted/20">
        <div className="container mx-auto px-6">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.products.map((product) => (
              <StaggerItem key={product.slug}>
                <Link href={getProductHref(product.slug)} className="block h-full">
                  <GlowCard className="glass-card h-full group cursor-pointer">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-muted/20 flex items-center justify-center p-8">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={400}
                        height={300}
                        className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                      {product.specs && (
                        <span className="absolute top-3 left-3 px-2 py-1 text-[11px] font-medium bg-background/85 backdrop-blur rounded-full">
                          Technical data
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-xs uppercase tracking-wider text-primary mb-2">
                        {product.tag}
                      </p>
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      {product.description && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                          {product.description}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary mt-4">
                        View details
                        <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </GlowCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Other technologies */}
      <section className="relative py-16">
        <div className="container mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-2xl font-bold mb-6">Other technologies</h2>
            <div className="flex flex-wrap gap-2">
              {productCategories
                .filter((item) => item.id !== category.id)
                .map((item) => (
                  <Link
                    key={item.id}
                    href={getProductCategoryPageHref(item.id)}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
