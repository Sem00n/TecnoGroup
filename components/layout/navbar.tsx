"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { navigation, categoryLabels } from "@/lib/data"


import { ThemeToggle } from "@/components/ThemeToggle"



export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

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
              <Phone className="size-4" />
              <a href="tel:+201227438215" className="hover:text-primary transition-colors">+201227438215</a>
              <a href="tel:+201277794876" className="hover:text-primary transition-colors">+201277794876</a>
            </span>
            <a href="mailto:sales@tgi-coding.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="size-4" />
              <span>sales@tgi-coding.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Exclusive Distributor Of Koenig & Bauer Coding </span>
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
        <nav className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
             <Image
                src="/images/logo/tgi.png"
                alt="Tecno Germany Int"
                width={120}
                height={50}
                className="h-12 w-auto"
                priority
              />
              <div className="flex flex-col">
                <span
                  className="font-bold text-lg leading-tight"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  Tecno Germany Int
                </span>
                <span
                  className="text-xs text-muted-foreground leading-tight"
                  style={{ fontFamily: "var(--font-allura)" }}
                >
                  All Coding technology
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.main.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.name === "Technologies" && setActiveDropdown("technologies")}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                      pathname === item.href
                        ? "text-primary"
                        : "text-foreground/80 hover:text-foreground hover:bg-white/5"
                    )}
                  >
                    {item.name}
                    {item.name === "Technologies" && (
                      <ChevronDown className={cn(
                        "size-4 transition-transform",
                        activeDropdown === "technologies" && "rotate-180"
                      )} />
                    )}
                  </Link>

                  {/* Technologies Dropdown */}
                  {item.name === "Technologies" && (
                    <AnimatePresence>
                      {activeDropdown === "technologies" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 pt-2"
                        >
                          <div className="w-64 bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl overflow-hidden">
                            <div className="p-2">
                              {navigation.technologies.map((tech) => (
                                <Link
                                  key={tech.name}
                                  href={tech.href}
                                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm hover:bg-white/5 transition-colors group"
                                >
                                  <div className="size-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                                  <span>{tech.name}</span>
                                </Link>
                              ))}
                            </div>
                            <div className="border-t border-border p-4 bg-muted/30">
                              <Link
                                href="/products"
                                className="text-sm text-primary hover:underline"
                              >
                                View all machines →
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA, Theme Toggle & Mobile Toggle */}
            <div className="flex items-center gap-2 lg:gap-4">
              <ThemeToggle />

              <Button asChild className="hidden lg:flex glow-teal-sm">
                <Link href="/contact">Get Quote</Link>
              </Button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Toggle menu"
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
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-card border-l border-border p-6 overflow-y-auto"
            >
              <div className="flex flex-col gap-6 pt-20">
                {navigation.main.map((item) => (
                  <div key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block text-2xl font-semibold transition-colors",
                        pathname === item.href ? "text-primary" : "text-foreground hover:text-primary"
                      )}
                    >
                      {item.name}
                    </Link>
                    {item.name === "Technologies" && (
                      <div className="mt-4 ml-4 flex flex-col gap-3">
                        {navigation.technologies.map((tech) => (
                          <Link
                            key={tech.name}
                            href={tech.href}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {tech.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <div className="pt-6 border-t border-border">
                  <Button asChild className="w-full glow-teal-sm" size="lg">
                    <Link href="/contact">Get Quote</Link>
                  </Button>
                </div>

                <div className="pt-6 border-t border-border space-y-4">
                  <a href="tel:+201227438215" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                    <Phone className="size-5" />
                    <span>+201227438215</span>
                  </a>
                  <a href="tel:+201277794876" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                    <Phone className="size-5" />
                    <span>+201277794876</span>
                  </a>
                  <a href="mailto:sales@tgi-coding.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                    <Mail className="size-5" />
                    <span>sales@tgi-coding.com</span>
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
