import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import {
  productCategories,
  getProductHref,
  getProductTechnologyHref,
} from "@/lib/products"
import { CijFaq } from "@/components/faq/cij-faq"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Machines",
  description:
    "Every Koenig & Bauer Coding machine Tecno Germany International supplies in Egypt: continuous-inkjet, laser, DOD inkjet, thermal transfer overprint, print & apply and hot-foil systems, with technical data.",
  alternates: { canonical: "/products" },
}

export default function ProductsPage() {
  const totalMachines = productCategories.reduce(
    (sum, category) => sum + category.products.length,
    0
  )

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />

        <div className="relative container mx-auto px-6">
          <ScrollReveal className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                Our Machines
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Every Machine We Supply
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              {totalMachines} machines across six coding technologies, grouped by
              technology. Open any machine for its full technical data.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Technology jump links */}
      <section className="relative py-6 border-y border-border bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {productCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="px-4 py-2 rounded-full text-sm font-medium bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                {category.label}
              </a>
            ))}
            <Link
              href="/technologies"
              className="px-4 py-2 rounded-full text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              Compare technologies
            </Link>
          </div>
        </div>
      </section>

      <CijFaq />

      {/* Machines by technology */}
      {productCategories.map((category, index) => {
        const technologyHref = getProductTechnologyHref(category.id)
        return (
          <section
            key={category.id}
            id={category.id}
            className={`relative py-16 md:py-20 scroll-mt-24 ${
              index % 2 === 1 ? "bg-muted/20 border-y border-border" : ""
            }`}
          >
            <div className="container mx-auto px-6">
              <ScrollReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold">{category.label}</h2>
                  <p className="text-muted-foreground mt-2">
                    {category.products.length}{" "}
                    {category.products.length === 1 ? "machine" : "machines"}
                  </p>
                </div>
                {technologyHref && (
                  <Link
                    href={technologyHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                  >
                    Technology overview
                    <ArrowRight className="size-4" />
                  </Link>
                )}
              </ScrollReveal>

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
        )
      })}

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20" />

        <div className="relative container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Not sure which machine fits your line?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              Tell us what you print, on what material, at what speed. We will
              recommend the right system and quote it.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground glow-teal"
              >
                Get a Quote
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/technologies"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-medium hover:bg-muted/50 transition-colors"
              >
                Compare technologies
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
