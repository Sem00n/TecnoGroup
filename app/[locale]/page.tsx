import type { Metadata } from "next"
import { Navbar, Footer } from "@/components/layout"
import {
  HeroCarousel,
  PartnerBadge,
  StatsSection,
  TechnologiesPreview,
  IndustriesSection,
  ProductsShowcase,
  CTABanner,
} from "@/components/home"
import { getMessages } from "@/lib/i18n"
import { isLocale } from "@/lib/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const m = getMessages(locale)

  return buildPageMetadata({
    locale,
    path: "/",
    title: m.meta.homeTitle,
    description: m.meta.homeDescription,
    absoluteTitle: true,
  })
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroCarousel />
      <PartnerBadge />
      <StatsSection />
      <TechnologiesPreview />
      <IndustriesSection />
      <ProductsShowcase />
      <CTABanner />
      <Footer />
    </main>
  )
}
