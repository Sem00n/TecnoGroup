"use client"

import Link from "next/link"
import { ArrowRight, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar, Footer } from "@/components/layout"
import { useI18n } from "@/components/i18n/locale-provider"

export default function LocaleNotFound() {
  const { messages, href } = useI18n()
  const m = messages.meta
  const c = messages.common

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[60vh] items-center overflow-hidden py-24">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative container mx-auto px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">404</p>
          <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-bold md:text-5xl">
            {c.notFoundHeading}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">{c.notFoundBody}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="glow-teal group">
              <Link href={href("/")}>
                <Home className="size-4" aria-hidden="true" />
                {c.goHome}
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={href("/contact")}>{c.contactOurTeam}</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
