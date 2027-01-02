import type { Metadata, Viewport } from "next"
import { Oswald, Archivo, JetBrains_Mono, Lato, Allura } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "./providers"
import "./globals.css"

const inter = Oswald({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap"
})

const sora = Archivo({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
  display: "swap"
})

const geistMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500"]
})

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["700"],
  display: "swap"
})

const allura = Allura({
  subsets: ["latin"],
  variable: "--font-allura",
  weight: "400",
  display: "swap"
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tgi-coding.com"

const siteName = "Tecno Germany International"

const siteDescription =
  "Tecno Germany International is the exclusive distributor of Koenig & Bauer Coding in Egypt, supplying continuous inkjet, laser, thermal transfer overprint and print & apply systems, inks and consumables to manufacturers since 2004."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Industrial Coding & Marking Solutions`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | Industrial Coding & Marking Solutions`,
    description: siteDescription,
    url: "/",
    locale: "en_EG",
    images: [
      {
        url: "/images/hero/herro.jpg",
        alt: "Industrial coding and marking systems from Tecno Germany International",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Industrial Coding & Marking Solutions`,
    description: siteDescription,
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e4f2f1" },
    { media: "(prefers-color-scheme: dark)", color: "#061413" },
  ],
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} ${lato.variable} ${allura.variable}`}
    >
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        <Providers>
          {children}
          {process.env.NODE_ENV === "production" && <Analytics />}
        </Providers>
      </body>
    </html>
  )
}
