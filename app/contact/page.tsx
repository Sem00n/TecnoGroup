"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar, Footer } from "@/components/layout"
import { ScrollReveal, StaggerContainer, StaggerItem, GlowCard, MagneticButton } from "@/components/animations"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, ArrowRight, CheckCircle } from "lucide-react"
import { WEB3FORMS_ENDPOINT, WEB3FORMS_ACCESS_KEY } from "@/lib/web3forms"

export default function ContactPage() {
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
  e.preventDefault();
  setIsSubmitting(true);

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
    });

    const result = await response.json();

    if (result.success) {
      setIsSubmitted(true);
    } else {
      alert("An error occurred. Please try again.");
    }
  } catch (error) {
    alert("A connection error occurred. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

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
                Contact Us
              </span>
              <div className="h-px w-12 bg-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Get in Touch With Our Experts
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Ready to optimize your production line? Contact us for a free consultation and quote.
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
                  <Phone className="size-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
             <div className="flex flex-col gap-1">
                  <a
                    href="tel:+201277794876"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +201277794876
                  </a>

                  <a
                    href="tel:+201227438215"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +201227438215
                  </a>
                </div>
                
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="size-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <a href="mailto:sales@tgi-coding.com" className="text-muted-foreground hover:text-primary transition-colors">
                  sales@tgi-coding.com
                </a>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="size-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground text-sm">
                  10 Mostafa El Bradei, El Nozha El Gedida, Cairo, Egypt
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-6 text-center h-full">
                <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="size-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Working Hours</h3>
                <p className="text-muted-foreground text-sm">
                  Sun - Thu: 9AM - 5PM<br />
                  24/7 Technical Support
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
                      <CheckCircle className="size-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Thank You!</h3>
                    <p className="text-muted-foreground mb-6">
                      Your message has been received. Our team will contact you within 24 hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold mb-2">Request a Quote</h2>
                    <p className="text-muted-foreground mb-8">
                      Fill out the form below and our experts will get back to you shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium mb-2">
                            Company Name
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formState.company}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder="Your Company"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            placeholder="+20 xxx xxx xxxx"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="industry" className="block text-sm font-medium mb-2">
                          Industry
                        </label>
                        <select
                          id="industry"
                          name="industry"
                          value={formState.industry}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                        >
                          <option value="">Select your industry</option>
                          <option value="pharmaceutical">Pharmaceutical & Healthcare</option>
                          <option value="food-beverage">Food & Beverage</option>
                          <option value="cosmetics">Cosmetics & Personal Care</option>
                          <option value="automotive">Automotive & Parts</option>
                          <option value="electronics">Electronics & Components</option>
                          <option value="building-materials">Building Materials</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                          placeholder="Tell us about your coding and marking requirements..."
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full glow-teal-sm group"
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>Sending...</>
                        ) : (
                          <>
                            Send Message
                            <Send className="size-4 group-hover:translate-x-1 transition-transform" />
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
                  <h2 className="text-3xl font-bold mb-4">
                    Ready to Transform Your Production?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Our team of experts is ready to help you find the perfect coding and marking solution for your specific needs. Whether you need a single printer or a complete line integration, we are here to help.
                  </p>
                </div>

                {/* WhatsApp CTA */}
                <GlowCard className="glass-card p-6">
                  <div className="flex items-center gap-4">
                    <div className="size-14 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <MessageCircle className="size-7 text-green-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Chat on WhatsApp</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Get instant responses from our team
                      </p>
                      <Button asChild variant="outline" size="sm" className="bg-green-500/10 border-green-500/30 hover:bg-green-500/20">
                        <a href="https://wa.me/+201277794876" target="_blank" rel="noopener noreferrer">
                          Start Chat
                          <ArrowRight className="size-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </GlowCard>

                {/* Why Choose Us */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Why Choose Tecno Germany Int?</h3>
                  <ul className="space-y-3">
                    {[
                      "Official Koenig & Bauer Coding Partner",
                      "25+ years of industry experience",
                      "Certified technicians across Egypt",
                      "24/7 technical support available",
                      "Comprehensive service contracts",
                      "Genuine parts and consumables",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3 text-muted-foreground">
                        <CheckCircle className="size-5 text-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Map Placeholder */}
               <div className="relative h-64 rounded-xl overflow-hidden border border-border">
  <iframe
    src="https://www.google.com/maps?q=tecno+germany+int+cairo+egypt&output=embed"
    className="absolute inset-0 w-full h-full"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>

  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
    <p className="text-sm text-muted-foreground">
      10 Mostafa El Bradei, El Nozha El Gedida, Cairo, Egypt
    </p>

    <Button asChild variant="link" size="sm" className="p-0 mt-1 h-auto">
      <a
        href="https://maps.google.com/?q=tecno+germany+int+cairo+egypt"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in Google Maps
        <ArrowRight className="size-4 ml-1" />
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
