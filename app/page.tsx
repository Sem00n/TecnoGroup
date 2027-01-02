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
import { VideoSection } from "@/components/videos/video-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroCarousel />
      <PartnerBadge />
      <StatsSection />
      <TechnologiesPreview />
      <IndustriesSection />
      <VideoSection />
      <ProductsShowcase />
      <CTABanner />
      <Footer />
    </main>
  )
}
