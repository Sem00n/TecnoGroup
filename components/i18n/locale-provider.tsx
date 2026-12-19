"use client"

import { createContext, useContext, useMemo, type ReactNode } from "react"
import type { Messages } from "@/lib/i18n"
import {
  localeDirection,
  localePath,
  type Locale,
} from "@/lib/i18n/config"

interface LocaleContextValue {
  locale: Locale
  messages: Messages
  dir: "ltr" | "rtl"
  /** Prefix an app path with the active locale: "/contact" -> "/ar/contact". */
  href: (path: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale
  messages: Messages
  children: ReactNode
}) {
  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      messages,
      dir: localeDirection[locale],
      href: (path: string) => localePath(locale, path),
    }),
    [locale, messages]
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useI18n(): LocaleContextValue {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error("useI18n must be used inside a LocaleProvider")
  }
  return context
}
