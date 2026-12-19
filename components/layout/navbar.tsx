"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { navigationLinks, technologyCategoryLinks, contactDetails } from "@/lib/data"
import { stripLocale } from "@/lib/i18n/config"
import { useI18n } from "@/components/i18n/locale-provider"
import { LanguageSwitcher } from "@/components/i18n/language-switcher"
import { ThemeToggle } from "@/components/ThemeToggle"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const { messages, href, dir } = useI18n()
  const m = messages

  const currentPath = stripLocale(pathname || "/")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-industrial-darker border-b border-border/50">
        <div className="container mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Phone className="size-4" aria-hidden="true" />
              {contactDetails.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  dir="ltr"
                  className="hover:text-primary transition-colors"
                >
                  {phone}
                </a>
              ))}
            </span>
            <a
              href={`mailto:${contactDetails.email}`}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span dir="ltr">{contactDetails.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{m.topbar.exclusiveDistributor}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/10"
            : "bg-transparent"
        )}
      >
        <nav className="container mx-auto px-6" aria-label={m.nav.mainMenu}>
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href={href("/")} className="flex items-center gap-3 group">
              <Image
                src="/images/logo/tgi.png"
                alt={m.common.brandName}
                width={120}
                height={50}
                className="h-12 w-auto"
                priority
              />
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">{m.common.brandName}</span>
                <span className="text-xs text-muted-foreground leading-tight">
                  {m.common.brandTagline}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigationLinks.map((item) => {
                const isTechnologies = item.key === "technologies"
                const isActive =
                  item.href === "/" ? currentPath === "/" : currentPath.startsWith(item.href)

                return (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => isTechnologies && setActiveDropdown("technologies")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={href(item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                        isActive
                          ? "text-primary"
                          : "text-foreground/80 hover:text-foreground hover:bg-white/5"
                      )}
                    >
                      {m.nav[item.key]}
                      {isTechnologies && (
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "size-4 transition-transform",
                            activeDropdown === "technologies" && "rotate-180"
                          )}
                        />
                      )}
                    </Link>

                    {/* Technologies Dropdown */}
                    {isTechnologies && (
                      <AnimatePresence>
                        {activeDropdown === "technologies" && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full start-0 pt-2"
                          >
                            <div className="w-64 bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl overflow-hidden">
                              <div className="p-2">
                                {technologyCategoryLinks.map((tech) => (
                                  <Link
                                    key={tech.category}
                                    href={href(tech.href)}
                                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm hover:bg-white/5 transition-colors group"
                                  >
                                    <div className="size-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                                    <span>{m.data.categoryLabels[tech.category]}</span>
                                  </Link>
                                ))}
                              </div>
                              <div className="border-t border-border p-4 bg-muted/30">
                                <Link
                                  href={href("/technologies")}
                                  className="text-sm text-primary hover:underline"
                                >
                                  {m.nav.viewAllTechnologies}{" "}
                                  <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
                                    →
                                  </span>
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                )
              })}
            </div>

            {/* CTA, Language, Theme & Mobile Toggle */}
            <div className="flex items-center gap-2 lg:gap-4">
              <LanguageSwitcher className="hidden sm:inline-flex" />
              <ThemeToggle />

              <Button asChild className="hidden lg:flex glow-teal-sm">
                <Link href={href("/contact")}>{m.nav.getQuote}</Link>
              </Button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label={isMobileMenuOpen ? m.nav.closeMenu : m.nav.openMenu}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/95 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.nav
              id="mobile-menu"
              aria-label={m.nav.mainMenu}
              initial={{ x: dir === "rtl" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: dir === "rtl" ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute end-0 top-0 bottom-0 w-full max-w-sm bg-card border-s border-border p-6 overflow-y-auto"
            >
              <div className="flex flex-col gap-6 pt-20">
                {navigationLinks.map((item) => (
                  <div key={item.key}>
                    <Link
                      href={href(item.href)}
                      className={cn(
                        "block text-2xl font-semibold transition-colors",
                        currentPath === item.href
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      )}
                    >
                      {m.nav[item.key]}
                    </Link>
                    {item.key === "technologies" && (
                      <div className="mt-4 ms-4 flex flex-col gap-3">
                        {technologyCategoryLinks.map((tech) => (
                          <Link
                            key={tech.category}
                            href={href(tech.href)}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {m.data.categoryLabels[tech.category]}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <span className="text-sm text-muted-foreground">{m.common.language}</span>
                  <LanguageSwitcher variant="menu" />
                </div>

                <div className="pt-6 border-t border-border">
                  <Button asChild className="w-full glow-teal-sm" size="lg">
                    <Link href={href("/contact")}>{m.nav.getQuote}</Link>
                  </Button>
                </div>

                <div className="pt-6 border-t border-border space-y-4">
                  {contactDetails.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Phone className="size-5" aria-hidden="true" />
                      <span dir="ltr">{phone}</span>
                    </a>
                  ))}
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="size-5" aria-hidden="true" />
                    <span dir="ltr">{contactDetails.email}</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
