import type { Metadata } from "next"
import { Suspense } from "react"
import { TechnologiesContent } from "./technologies-content"
import { getMessages } from "@/lib/i18n"
import { isLocale } from "@/lib/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

export const dynamic = "force-dynamic"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const m = getMessages(locale)

  return buildPageMetadata({
    locale,
    path: "/technologies",
    title: m.technologiesPage.eyebrow,
    description: m.technologiesPage.description,
    image: "/images/technologies/AJ5-X.webp",
  })
}

export default async function TechnologiesPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) return null
  const m = getMessages(locale)

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-muted-foreground">
          {m.common.loading}
        </div>
      }
    >
      <TechnologiesContent />
    </Suspense>
  )
}
