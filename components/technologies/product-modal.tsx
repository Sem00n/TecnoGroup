"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowRight, CheckCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Technology } from "@/lib/content"
import { contactDetails } from "@/lib/data"
import { useI18n } from "@/components/i18n/locale-provider"

interface ProductModalProps {
  product: Technology | null
  isOpen: boolean
  onClose: () => void
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { messages, href } = useI18n()
  const m = messages.technologyDetail

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  if (!product) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-6xl max-h-[90vh] m-4 overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
          >
            <div className="glass-card overflow-hidden">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 end-4 z-10 size-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background transition-colors"
                aria-label={messages.nav.closeMenu}
              >
                <X className="size-5" aria-hidden="true" />
              </button>

              <div className="flex flex-col lg:flex-row max-h-[90vh] overflow-y-auto lg:overflow-hidden">
                {/* Left Side - Image */}
                <div className="relative w-full lg:w-1/2 h-64 lg:h-auto lg:min-h-[600px] shrink-0">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-background/50 rtl:lg:bg-gradient-to-l" />

                  {/* Category Badge */}
                  <div className="absolute top-4 start-4">
                    <span className="px-3 py-1.5 text-sm font-medium bg-primary/90 text-primary-foreground rounded-full">
                      {product.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Right Side - Content */}
                <div className="w-full lg:w-1/2 p-6 lg:p-10 lg:overflow-y-auto lg:max-h-[90vh]">
                  {/* Header */}
                  <div className="mb-8">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-3">{product.name}</h2>
                    <p className="text-lg text-primary font-medium">{product.tagline}</p>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <div className="size-2 rounded-full bg-primary" />
                      {m.keyFeatures}
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applications */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <div className="size-2 rounded-full bg-primary" />
                      {m.applications}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app) => (
                        <span
                          key={app}
                          className="px-3 py-1.5 text-sm bg-muted rounded-full text-muted-foreground"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Specifications */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <div className="size-2 rounded-full bg-primary" />
                      {m.specifications}
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {product.specifications.map((spec) => (
                        <div key={spec.key} className="bg-muted/50 rounded-lg p-3">
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                            {spec.label}
                          </p>
                          <p className="text-sm font-medium" dir="auto">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                    <Button asChild className="flex-1 glow-teal-sm group">
                      <Link href={href("/contact")}>
                        {m.requestQuote}
                        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
                      </Link>
                    </Button>

                    <Button variant="outline" size="icon" asChild>
                      <a href={`tel:${contactDetails.phones[0]}`} aria-label={messages.common.callUs}>
                        <Phone className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
