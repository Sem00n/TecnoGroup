import { Navbar, Footer } from "@/components/layout"
import {
  HeroCarousel,
  PartnerBadge,
  StatsSection,
  TechnologiesPreview,
  IndustriesSection,
  TestimonialsSection,
  CTABanner,
} from "@/components/home"
import { ThemeToggle } from "@/components/ThemeToggle"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroCarousel />
      <PartnerBadge />
      <StatsSection />
      <TechnologiesPreview />
      <IndustriesSection />
      <TestimonialsSection />
      <CTABanner />
      <Footer />
    </main>
  )
  return (
    <div>
      <ThemeToggle />
      
    </div>
  )
}



