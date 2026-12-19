"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { useI18n } from "@/components/i18n/locale-provider"
import {
  localeCookieName,
  localeNames,
  localePath,
  localeShortNames,
  locales,
  stripLocale,
  type Locale,
} from "@/lib/i18n/config"

type Variant = "compact" | "menu" | "inline"

export function LanguageSwitcher({
  variant = "compact",
  className,
}: {
  variant?: Variant
  className?: string
}) {
  const { locale, messages } = useI18n()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const switchTo = (next: Locale) => {
    if (next === locale) return

    // Remember the choice for the next visit, including a bare "/" request.
    document.cookie = `${localeCookieName}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`

    const rest = stripLocale(window.location.pathname)
    const target = `${localePath(next, rest)}${window.location.search}${window.location.hash}`
    startTransition(() => router.push(target))
  }

  if (variant === "inline") {
    return (
      <div className={cn("flex items-center gap-2 text-sm", className)}>
        <Globe aria-hidden="true" className="size-4 text-muted-foreground" />
        <span className="sr-only">{messages.common.language}</span>
        {locales.map((code, index) => (
          <span key={code} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="text-muted-foreground/50">/</span>}
            <button
              type="button"
              onClick={() => switchTo(code)}
              disabled={isPending}
              aria-current={code === locale ? "true" : undefined}
              className={cn(
                "transition-colors",
                code === locale
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {localeNames[code]}
            </button>
          </span>
        ))}
      </div>
    )
  }

  const isMenu = variant === "menu"

  return (
    <div
      role="group"
      aria-label={messages.common.languageSwitch}
      className={cn(
        "inline-flex items-center rounded-full border border-border/70 bg-background/60 backdrop-blur",
        isMenu ? "gap-1 p-1" : "gap-0.5 p-0.5",
        className
      )}
    >
      <Globe
        aria-hidden="true"
        className={cn("text-muted-foreground", isMenu ? "ms-2 me-1 size-4" : "ms-1.5 me-0.5 size-3.5")}
      />
      {locales.map((code) => {
        const active = code === locale
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            disabled={isPending}
            aria-label={localeNames[code]}
            aria-current={active ? "true" : undefined}
            lang={code}
            className={cn(
              "rounded-full font-semibold transition-colors",
              isMenu ? "px-3 py-1.5 text-sm" : "px-2.5 py-1 text-xs",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {localeShortNames[code]}
          </button>
        )
      })}
    </div>
  )
}
