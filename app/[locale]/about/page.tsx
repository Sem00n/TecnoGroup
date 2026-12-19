import type { Metadata } from "next"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal } from "@/components/animations"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Eye, Globe2, Handshake, Wrench } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getMessages } from "@/lib/i18n"
import { isLocale, localePath } from "@/lib/i18n/config"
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
    path: "/about",
    title: m.aboutPage.eyebrow,
    description: m.aboutPage.intro,
    image: "/images/hero/tgi3.jpg",
    imageAlt: m.aboutPage.leadershipAlt,
  })
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return null
  const m = getMessages(locale).aboutPage
  const contactHref = localePath(locale, "/contact")

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute -end-24 top-8 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

        <div className="container mx-auto px-4 py-24 text-center md:py-32">
          <ScrollReveal>
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              {m.eyebrow}
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {m.titleLine1}
              <span className="block text-primary">{m.titleLine2}</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {m.intro}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-8">
              <div className="border-t border-border/70 pt-5">
                <p className="text-4xl font-bold tracking-tight text-primary md:text-5xl">2004</p>
                <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                  {m.established}
                </p>
              </div>
              <div className="border-t border-border/70 pt-5">
                <p className="text-4xl font-bold tracking-tight text-primary md:text-5xl">1995</p>
                <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                  {m.experienceSince}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Leadership and company story */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <ScrollReveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-2xl border border-border/60 shadow-xl">
                <Image
                  src="/images/hero/tgi3.jpg"
                  alt={m.leadershipAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-3 text-center text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {m.leadershipCaption}
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              <ScrollReveal>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  {m.whoWeAre}
                </span>
                <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
                  {m.storyTitle}
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <p className="text-lg leading-relaxed text-muted-foreground">{m.storyP1}</p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="leading-relaxed text-muted-foreground">{m.storyP2}</p>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="grid gap-4 border-t border-border/60 pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Wrench className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold">{m.technicalSupport}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {m.technicalSupportCopy}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Handshake className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold">{m.customerPartnership}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {m.customerPartnershipCopy}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* International relationships */}
      <section className="bg-card/30 py-20 md:py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {m.internationalEyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              {m.internationalTitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {m.internationalCopy}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <figure className="overflow-hidden rounded-2xl border border-border/60 bg-background shadow-lg">
              <div className="relative aspect-[16/8] w-full">
                <Image
                  src="/images/hero/tgi2.jpg"
                  alt={m.internationalAlt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-4 text-center text-sm text-muted-foreground">
                {m.internationalCaption}
              </figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-3 text-center">
              <Globe2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted-foreground">{m.internationalNote}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {m.directionEyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{m.directionTitle}</h2>
          </ScrollReveal>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <ScrollReveal>
              <div className="h-full rounded-2xl border border-border/60 bg-card p-8 md:p-10">
                <Target className="mb-6 h-7 w-7 text-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {m.missionLabel}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{m.missionTitle}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{m.missionCopy}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="h-full rounded-2xl border border-border/60 bg-card p-8 md:p-10">
                <Eye className="mb-6 h-7 w-7 text-primary" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {m.visionLabel}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{m.visionTitle}</h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">{m.visionCopy}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-card px-6 py-14 text-center md:px-16 md:py-16">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                {m.workWithUs}
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
                {m.ctaTitle}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                {m.ctaCopy}
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="px-8">
                  <Link href={contactHref}>
                    {m.ctaButton}
                    <ArrowRight className="ms-2 h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
