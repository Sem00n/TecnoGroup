"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faToggleOn, faToggleOff } from "@fortawesome/free-solid-svg-icons"
import { cn } from "@/lib/utils"

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // The resolved theme is only known on the client; render a placeholder until
  // after hydration so server and client markup match.
  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex items-center justify-center rounded-lg p-1.5 text-foreground hover:bg-white/5 transition-colors",
        className
      )}
    >
      {mounted ? (
        <FontAwesomeIcon icon={isDark ? faToggleOn : faToggleOff} className="text-2xl" />
      ) : (
        <span className="block size-6" aria-hidden="true" />
      )}
    </button>
  )
}
