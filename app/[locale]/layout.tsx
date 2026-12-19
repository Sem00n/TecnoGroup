import type { Metadata, Viewport } from "next"
import { Oswald, Archivo, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { notFound } from "next/navigation"
import { Providers } from "../providers"
import { LocaleProvider } from "@/components/i18n/locale-provider"
import { getMessages } from "@/lib/i18n"
import {
  isLocale,
  localeDirection,
  localeHtmlLang,
  localeOgLocale,
  localePath,
  locales,
} from "@/lib/i18n/config"
import { languageAlternates, siteUrl } from "@/lib/seo"
import "../globals.css"

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const body = Archivo({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500"],
})

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

interface LayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}

  const m = getMessages(locale)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: m.meta.homeTitle,
      template: `%s | ${m.meta.siteName}`,
    },
    description: m.meta.homeDescription,
    applicationName: m.meta.siteName,
    alternates: {
      canonical: localePath(locale, "/"),
      languages: languageAlternates("/"),
    },
    openGraph: {
      type: "website",
      siteName: m.meta.siteName,
      title: m.meta.homeTitle,
      description: m.meta.homeDescription,
      url: localePath(locale, "/"),
      locale: localeOgLocale[locale],
      images: [
        {
          url: "/images/hero/herro.jpg",
          alt: m.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.meta.homeTitle,
      description: m.meta.homeDescription,
      images: ["/images/hero/herro.jpg"],
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-light-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-dark-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e4f2f1" },
    { media: "(prefers-color-scheme: dark)", color: "#061413" },
  ],
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params
  if (!isLocale(locale)) {
    notFound()
  }

  const messages = getMessages(locale)

  return (
    <html
      lang={localeHtmlLang[locale]}
      dir={localeDirection[locale]}
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} ${arabic.variable}`}
    >
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        <Providers>
          <LocaleProvider locale={locale} messages={messages}>
            {children}
          </LocaleProvider>
          {process.env.NODE_ENV === "production" && <Analytics />}
        </Providers>
      </body>
    </html>
  )
}
