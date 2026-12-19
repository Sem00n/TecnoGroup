import type { Metadata } from "next"
import { ContactContent } from "./contact-content"
import { getMessages } from "@/lib/i18n"
import { isLocale } from "@/lib/i18n/config"
import { buildPageMetadata } from "@/lib/seo"

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const m = getMessages(locale)

  return buildPageMetadata({
    locale,
    path: "/contact",
    title: m.contactPage.eyebrow,
    description: m.contactPage.description,
  })
}

export default function ContactPage() {
  return <ContactContent />
}
