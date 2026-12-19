import type { Metadata } from "next"
import { getMessages } from "@/lib/i18n"
import { localeOgLocale, localePath, locales, type Locale } from "@/lib/i18n/config"

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tgi-coding.com"

export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const code of locales) {
    languages[code] = localePath(code, path)
  }
  languages["x-default"] = localePath("en", path)
  return languages
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image,
  imageAlt,
  type = "website",
  absoluteTitle = false,
}: {
  locale: Locale
  /** Unlocalized path, e.g. "/technologies". */
  path: string
  title: string
  description: string
  image?: string
  imageAlt?: string
  type?: "website" | "article"
  /** Use the title exactly as given instead of appending the site name. */
  absoluteTitle?: boolean
}): Metadata {
  const m = getMessages(locale)
  const canonical = localePath(locale, path)
  const socialImage = image ?? "/images/hero/herro.jpg"
  const socialImageAlt = imageAlt ?? m.meta.ogImageAlt

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      type,
      siteName: m.meta.siteName,
      title,
      description,
      url: canonical,
      locale: localeOgLocale[locale],
      images: [{ url: socialImage, alt: socialImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  }
}
