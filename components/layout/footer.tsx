"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Facebook, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navigationLinks, technologyCategoryLinks, contactDetails } from "@/lib/data"
import { ScrollReveal, AnimatedLine } from "@/components/animations"
import { WEB3FORMS_ENDPOINT, WEB3FORMS_ACCESS_KEY } from "@/lib/web3forms"
import { useI18n } from "@/components/i18n/locale-provider"
import { LanguageSwitcher } from "@/components/i18n/language-switcher"

type NewsletterStatus = "idle" | "submitting" | "success" | "error"

export function Footer() {
  const { messages, href } = useI18n()
  const m = messages.footer
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterStatus, setNewsletterStatus] = useState<NewsletterStatus>("idle")
  const [newsletterMessage, setNewsletterMessage] = useState("")

  const isSubmitting = newsletterStatus === "submitting"

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    setNewsletterStatus("submitting")
    setNewsletterMessage(m.subscribing)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "Newsletter subscription",
          email: newsletterEmail,
          message: `Please add ${newsletterEmail} to the Tecno Germany International newsletter.`,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setNewsletterStatus("success")
        setNewsletterMessage(m.subscribeSuccess)
        setNewsletterEmail("")
      } else {
        setNewsletterStatus("error")
        setNewsletterMessage(m.subscribeError)
      }
    } catch {
      setNewsletterStatus("error")
      setNewsletterMessage(m.subscribeError)
    }
  }

  return (
    <footer className="relative bg-industrial-darker border-t border-border overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Newsletter Section */}
      <div className="relative border-b border-border">
        <div className="container mx-auto px-6 py-16">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl font-bold mb-4">{m.newsletterTitle}</h3>
              <p className="text-muted-foreground mb-6">{m.newsletterCopy}</p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  {m.emailLabel}
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  dir="ltr"
                  placeholder={m.emailPlaceholder}
                  value={newsletterEmail}
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value)
                    if (newsletterStatus !== "submitting") {
                      setNewsletterStatus("idle")
                      setNewsletterMessage("")
                    }
                  }}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                <Button type="submit" className="glow-teal-sm" disabled={isSubmitting}>
                  {isSubmitting ? m.subscribing : m.subscribe}
                </Button>
              </form>
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={
                  newsletterStatus === "error"
                    ? "mt-3 min-h-5 text-sm text-destructive"
                    : "mt-3 min-h-5 text-sm text-muted-foreground"
                }
              >
                {newsletterMessage}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <ScrollReveal delay={0}>
            <div>
              <Link href={href("/")} className="flex items-center gap-3 mb-6">
                <Image
                  src="/images/logo/tgi.png"
                  alt={messages.common.brandName}
                  width={120}
                  height={50}
                  className="h-12 w-auto"
                  priority
                />

                <div className="flex flex-col">
                  <span className="font-bold text-lg leading-tight">
                    {messages.common.brandName}
                  </span>
                  <span className="text-xs text-muted-foreground leading-tight">
                    {messages.common.brandTagline}
                  </span>
                </div>
              </Link>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {m.about}
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={contactDetails.facebook}
                  className="size-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
                  aria-label={m.facebook}
                >
                  <Facebook className="size-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal delay={0.1}>
            <div>
              <h4 className="font-semibold text-lg mb-6">{m.quickLinks}</h4>
              <ul className="space-y-4">
                {navigationLinks.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={href(item.href)}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {messages.nav[item.key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Technologies */}
          <ScrollReveal delay={0.2}>
            <div>
              <h4 className="font-semibold text-lg mb-6">{m.technologiesHeading}</h4>
              <ul className="space-y-4">
                {technologyCategoryLinks.map((item) => (
                  <li key={item.category}>
                    <Link
                      href={href(item.href)}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {messages.data.categoryLabels[item.category]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal delay={0.3}>
            <div>
              <h4 className="font-semibold text-lg mb-6">{m.contactHeading}</h4>
              <ul className="space-y-4">
                <li>
                  <div className="flex flex-col gap-2">
                    {contactDetails.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors text-sm group"
                      >
                        <Phone className="size-5 shrink-0 mt-0.5 group-hover:text-primary transition-colors" aria-hidden="true" />
                        <span dir="ltr">{phone}</span>
                      </a>
                    ))}
                  </div>
                </li>
                <li>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors text-sm group"
                  >
                    <Mail className="size-5 shrink-0 mt-0.5 group-hover:text-primary transition-colors" aria-hidden="true" />
                    <span dir="ltr">{contactDetails.email}</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-muted-foreground text-sm">
                    <MapPin className="size-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{m.address}</span>
                  </div>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>

        <AnimatedLine className="my-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground text-sm">
            {m.rights.replace("{year}", String(new Date().getFullYear()))}
          </p>
          <LanguageSwitcher variant="inline" />
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 end-8 size-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors glow-teal-sm z-50"
        aria-label={m.scrollToTop}
      >
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
    </footer>
  )
}
