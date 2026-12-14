"use client";

import { Navbar, Footer } from "@/components/layout";
import { ScrollReveal } from "@/components/animations";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Eye, Globe2, Handshake, Wrench } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute -right-24 top-8 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

        <div className="container mx-auto px-4 py-24 text-center md:py-32">
          <ScrollReveal>
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              About Tecno Group International
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Experience That Moves
              <span className="block text-primary">Industry Forward.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Industrial marking and coding expertise built on decades of
              experience, trusted relationships, and a commitment to helping
              manufacturers find the right solution for their operations.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-8">
              <div className="border-t border-border/70 pt-5">
                <p className="text-4xl font-bold tracking-tight text-primary md:text-5xl">2004</p>
                <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                  TGI Established
                </p>
              </div>
              <div className="border-t border-border/70 pt-5">
                <p className="text-4xl font-bold tracking-tight text-primary md:text-5xl">1995</p>
                <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
                  Experience Since
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Leadership and company story — image 1 of 2 */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <ScrollReveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-2xl border border-border/60 shadow-xl">
                <Image
                  src="/images/hero/tgi3.jpg"
                  alt="TGI leadership representatives"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-3 text-center text-xs uppercase tracking-[0.16em] text-muted-foreground">
                The leadership behind TGI
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              <ScrollReveal>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  Who We Are
                </span>
                <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
                  A focused team. A long-standing industry perspective.
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Tecno Group International (TGI) was established in 2004,
                  built on experience in industrial marking and coding dating
                  back to 1995. We supply marking and coding equipment,
                  printing solutions, inks, and consumables for manufacturing
                  and processing businesses.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="leading-relaxed text-muted-foreground">
                  Our team brings local and international experience across
                  different production environments. We work closely with
                  customers to understand their requirements and recommend
                  practical, cost-conscious solutions—supported by technical
                  assistance and after-sales service.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="grid gap-4 border-t border-border/60 pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Wrench className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-semibold">Technical Support</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Practical assistance beyond the initial supply.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Handshake className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-semibold">Customer Partnership</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Clear advice shaped around each customer’s needs.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* International relationships — image 2 of 2 */}
      <section className="bg-card/30 py-20 md:py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal className="mx-auto mb-10 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              International Connections
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              Strong relationships beyond borders.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Our work is strengthened by direct engagement with international
              technology partners and industry professionals. Visits and
              meetings such as this gathering in Germany help us maintain
              close professional connections and stay engaged with the people
              and expertise behind the technologies we bring to our market.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <figure className="overflow-hidden rounded-2xl border border-border/60 bg-background shadow-lg">
              <div className="relative aspect-[16/8] w-full">
                <Image
                  src="/images/hero/tgi2.jpg"
                  alt="TGI representatives with the Koenig and Bauer Coding international team in Germany"
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-4 text-center text-sm text-muted-foreground">
                TGI representatives with international industry professionals
                at Koenig &amp; Bauer in Germany.
              </figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-3 text-center">
              <Globe2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                We value knowledge exchange, trusted business relationships,
                and ongoing communication with our international partners.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Our Direction
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              What guides our work.
            </h2>
          </ScrollReveal>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <ScrollReveal>
              <div className="h-full rounded-2xl border border-border/60 bg-card p-8 md:p-10">
                <Target className="mb-6 h-7 w-7 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Our Mission
                </p>
                <h3 className="mt-3 text-2xl font-bold">
                  The right technology, backed by the right support.
                </h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  To supply technology suited to each project and its cost
                  requirements, provide high-quality technical support and
                  after-sales service, and keep our customers informed about
                  new developments through seminars and demonstrations.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="h-full rounded-2xl border border-border/60 bg-card p-8 md:p-10">
                <Eye className="mb-6 h-7 w-7 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Our Vision
                </p>
                <h3 className="mt-3 text-2xl font-bold">
                  Advanced technology. Efficient running costs.
                </h3>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  To make the latest technology available with low running
                  costs, helping our customers achieve reliable operation
                  and lasting satisfaction.
                </p>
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
                Work With TGI
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
                Let’s build a more reliable production process together.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                Speak with our team about your marking and coding requirements.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="px-8">
                  <Link href="/contact">
                    Contact Our Team <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
