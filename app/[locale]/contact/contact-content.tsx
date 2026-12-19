"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard } from "@/components/animations"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, ArrowRight, CheckCircle } from "lucide-react"
import { WEB3FORMS_ENDPOINT, WEB3FORMS_ACCESS_KEY } from "@/lib/web3forms"
import { contactDetails, industryRecords } from "@/lib/data"
import { buildIndustries } from "@/lib/content"
import { useI18n } from "@/components/i18n/locale-provider"

export function ContactContent() {
  const { messages, href } = useI18n()
  const m = messages.contactPage
  const industries = buildIndustries(messages)

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    industry: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          company: formState.company,
          phone: formState.phone,
          industry: formState.industry,
          message: formState.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
      } else {
        alert(m.errorGeneric)
      }
    } catch {
      alert(m.errorConnection)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const whyItems = [
    m.whyItems.partner,
    m.whyItems.experience,
    m.whyItems.technicians,
    m.whyItems.support,
    m.whyItems.contracts,
    m.whyItems.parts,
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative container mx-auto px-6">
          <ScrollReveal className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary font-medium tracking-wider uppercase text-sm">
                {m.eyebrow}
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">{m.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              {m.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative py-12 bg-muted/20 border-y border-border">
        <div className="container mx-auto px-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="size-7 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2">{m.phone}</h3>
                <div className="flex flex-col gap-1">
                  {contactDetails.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      dir="ltr"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="size-7 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2">{m.email}</h3>
                <a
                  href={`mailto:${contactDetails.email}`}
                  dir="ltr"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {contactDetails.email}
                </a>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="size-7 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2">{m.location}</h3>
                <p className="text-muted-foreground text-sm">{m.address}</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="size-7 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2">{m.workingHours}</h3>
                <p className="text-muted-foreground text-sm">
                  {m.workingHoursValue}
                  <br />
                  {m.supportHoursValue}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 gradient-mesh opacity-30" />

        <div className="relative container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left - Form */}
            <ScrollReveal direction="left">
              <GlowCard className="glass-card p-8 lg:p-10">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="size-10 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{m.successTitle}</h3>
                    <p className="text-muted-foreground mb-6">{m.successCopy}</p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      {m.sendAnother}
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold mb-2">{m.formTitle}</h2>
                    <p className="text-muted-foreground mb-8">{m.formCopy}</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium mb-2">
                            {m.fullName} *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder={m.fullNamePlaceholder}
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium mb-2">
                            {m.emailAddress} *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={handleChange}
                            required
                            dir="ltr"
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder={m.emailPlaceholder}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium mb-2">
                            {m.companyName}
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formState.company}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder={m.companyPlaceholder}
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium mb-2">
                            {m.phoneNumber}
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            dir="ltr"
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder={m.phonePlaceholder}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="industry" className="block text-sm font-medium mb-2">
                          {m.industry}
                        </label>
                        <select
                          id="industry"
                          name="industry"
                          value={formState.industry}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                        >
                          <option value="">{m.industryPlaceholder}</option>
                          {industries.map((industry) => (
                            <option key={industry.id} value={industry.id}>
                              {industry.name}
                            </option>
                          ))}
                          <option value="other">{m.industryOther}</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                          {m.message} *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                          placeholder={m.messagePlaceholder}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full glow-teal-sm group"
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>{m.sending}</>
                        ) : (
                          <>
                            {m.sendMessage}
                            <Send className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </GlowCard>
            </ScrollReveal>

            {/* Right - Info */}
            <ScrollReveal direction="right">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">{m.sideTitle}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{m.sideCopy}</p>
                </div>

                {/* WhatsApp CTA */}
                <GlowCard className="glass-card p-6">
                  <div className="flex items-center gap-4">
                    <div className="size-14 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <MessageCircle className="size-7 text-green-500" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{m.whatsappTitle}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{m.whatsappCopy}</p>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="bg-green-500/10 border-green-500/30 hover:bg-green-500/20"
                      >
                        <a
                          href={`https://wa.me/${contactDetails.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {m.whatsappCta}
                          <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </GlowCard>

                {/* Why Choose Us */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">{m.whyTitle}</h3>
                  <ul className="space-y-3">
                    {whyItems.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle className="size-5 text-primary shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Map */}
                <div className="relative h-64 rounded-xl overflow-hidden border border-border">
                  <iframe
                    title={m.mapTitle}
                    src={`https://www.google.com/maps?q=${contactDetails.mapsQuery}&output=embed`}
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>

                  <div className="absolute bottom-4 start-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <p className="text-sm text-muted-foreground">{m.address}</p>

                    <Button asChild variant="link" size="sm" className="p-0 mt-1 h-auto">
                      <a
                        href={`https://maps.google.com/?q=${contactDetails.mapsQuery}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {m.openInMaps}
                        <ArrowRight className="size-4 ms-1 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
