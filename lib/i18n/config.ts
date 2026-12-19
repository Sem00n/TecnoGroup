export const locales = ["en", "ar"] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = "en"

export const localeDirection: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
}

/** Native name of each language, used in the switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
}

/** Short code shown in the compact switcher. */
export const localeShortNames: Record<Locale, string> = {
  en: "EN",
  ar: "AR",
}

export const localeHtmlLang: Record<Locale, string> = {
  en: "en",
  ar: "ar-EG",
}

export const localeOgLocale: Record<Locale, string> = {
  en: "en_EG",
  ar: "ar_EG",
}

export const localeCookieName = "NEXT_LOCALE"

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value)
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar"
}

/** Prefix an app path ("/technologies") with the active locale. */
export function localePath(locale: Locale, path: string): string {
  if (!path) return `/${locale}`
  if (/^([a-z]+:)?\/\//i.test(path) || path.startsWith("#") || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path
  }
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`
  return `/${locale}${clean}`
}

/** Strip a leading locale segment from a pathname. */
export function stripLocale(pathname: string): string {
  const segments = pathname.split("/")
  if (isLocale(segments[1])) {
    const rest = segments.slice(2).join("/")
    return rest ? `/${rest}` : "/"
  }
  return pathname || "/"
}
