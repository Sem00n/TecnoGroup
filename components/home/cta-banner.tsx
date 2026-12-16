"use client"

import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal, MagneticButton } from "@/components/animations"

export function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20" />
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Glow Effects */}
      <div className="absolute left-0 top-0 w-[600px] h-[600px] gradient-radial-teal opacity-40" />
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] gradient-radial-teal opacity-40" />

      <div className="relative container mx-auto px-6">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Ready to Optimize Your Production Line?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
              Get in touch with our experts for a free consultation and discover the perfect coding solution for your industry.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton>
                <Button asChild size="lg" className="glow-teal group text-lg px-8 py-6">
                  <Link href="/contact">
                    Get a Free Quote
                    <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </MagneticButton>

              <MagneticButton>
                <Button asChild variant="outline" size="lg" className="group text-lg px-8 py-6">
                  <a href="tel:+201227438215">
                    <Phone className="size-5" />
                    Call Us Now
                  </a>
                </Button>
              </MagneticButton>
            </div>

            {/* Trust Badge */}
            <div className="mt-12 flex items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-green-500" />
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-green-500" />
                <span className="text-sm">Free Site Survey</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-green-500" />
                <span className="text-sm">Expert Installation</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
