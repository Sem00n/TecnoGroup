// Merges the structural data in lib/data.ts and lib/products.ts with the copy in
// lib/i18n/messages. Every function takes a Messages object, so the same code
// runs on the server (getMessages(locale)) and in client components
// (useI18n().messages).

import {
  certificateRecords,
  companyStats,
  heroSlideRecords,
  industryRecords,
  serviceRecords,
  technologyRecords,
  type TechnologyCategory,
} from "./data"
import { productCategoryIds, productRecords, type ProductCategoryId } from "./products"
import type { Messages } from "./i18n"

export interface Technology {
  id: string
  name: string
  shortName: string
  category: TechnologyCategory
  categoryLabel: string
  tagline: string
  description: string
  features: string[]
  applications: string[]
  specifications: { key: string; label: string; value: string }[]
  image: string
}

type TechnologyId = keyof Messages["data"]["technologies"]

export function buildTechnologies(m: Messages): Technology[] {
  return technologyRecords.map((record) => {
    const copy = m.data.technologies[record.id as TechnologyId]
    const specValues = (copy.specValues ?? {}) as Record<string, string>
    const specLabels = m.data.specLabels as Record<string, string>

    return {
      id: record.id,
      name: copy.name,
      shortName: copy.shortName,
      category: record.category,
      categoryLabel: m.data.categoryLabels[record.category],
      tagline: copy.tagline,
      description: copy.description,
      features: [...copy.features],
      applications: [...copy.applications],
      specifications: Object.keys(record.specifications).map((key) => ({
        key,
        label: specLabels[key] ?? key,
        value: specValues[key] ?? record.specifications[key],
      })),
      image: record.image,
    }
  })
}

export function getTechnology(m: Messages, id: string): Technology | undefined {
  return buildTechnologies(m).find((technology) => technology.id === id)
}

export function getTechnologyCategoryLabel(m: Messages, category: TechnologyCategory): string {
  return m.data.categoryLabels[category]
}

export function buildTechnologyFilters(m: Messages): { id: TechnologyCategory | "all"; label: string }[] {
  return [
    { id: "all", label: m.technologiesPage.allTechnologies },
    { id: "inkjet", label: m.data.categoryLabels.inkjet },
    { id: "laser", label: m.data.categoryLabels.laser },
    { id: "thermal", label: m.data.categoryLabels.thermal },
    { id: "print-apply", label: m.data.categoryLabels["print-apply"] },
    { id: "vision", label: m.data.categoryLabels.vision },
  ]
}

// ============================================
// INDUSTRIES
// ============================================

export interface Industry {
  id: string
  name: string
  description: string
  challenges: string[]
  solutions: string[]
  image: string
  icon: string
}

export function buildIndustries(m: Messages): Industry[] {
  return industryRecords.map((record) => {
    const copy = m.data.industries[record.id as keyof Messages["data"]["industries"]]
    return {
      id: record.id,
      name: copy.name,
      description: copy.description,
      challenges: [...copy.challenges],
      solutions: [...copy.solutions],
      image: record.image,
      icon: record.icon,
    }
  })
}

// ============================================
// SERVICES
// ============================================

export interface Service {
  id: string
  name: string
  description: string
  features: string[]
  image: string
  icon: string
}

export function buildServices(m: Messages): Service[] {
  return serviceRecords.map((record) => {
    const copy = m.data.services[record.id as keyof Messages["data"]["services"]]
    return {
      id: record.id,
      name: copy.name,
      description: copy.description,
      features: [...copy.features],
      image: record.image,
      icon: record.icon,
    }
  })
}

// ============================================
// STATS
// ============================================

export function buildCompanyStats(m: Messages) {
  return companyStats.map((stat) => ({
    value: stat.value,
    suffix: stat.suffix,
    label: m.stats.labels[stat.labelKey],
  }))
}

// ============================================
// HERO
// ============================================

export interface HeroSlide {
  id: string
  title: string
  subtitle: string
  description: string
  cta: { label: string; href: string }
  image?: string
  video?: string
  videoDarkScrim?: boolean
  videoPanel?: string
}

export function buildHeroSlides(m: Messages): HeroSlide[] {
  return heroSlideRecords.map((record) => {
    const copy = m.hero.slides[record.id]
    return {
      id: record.id,
      title: copy.title,
      subtitle: copy.subtitle,
      description: copy.description,
      cta: { label: copy.cta, href: record.ctaHref },
      image: record.image,
      video: record.video,
      videoDarkScrim: record.videoDarkScrim,
      videoPanel: record.videoPanel,
    }
  })
}

// ============================================
// PRODUCTS
// ============================================

export interface Product {
  slug: string
  name: string
  tag: string
  image: string
  category: ProductCategoryId
  categoryLabel: string
  description?: string
}

type ProductCopy = { tag: string; description?: string }

export function buildProducts(m: Messages): Product[] {
  const copies = m.data.products as Record<string, ProductCopy>

  return productRecords.map((record) => {
    const copy = copies[record.slug]
    return {
      slug: record.slug,
      name: record.name,
      tag: copy?.tag ?? "",
      image: record.image,
      category: record.category,
      categoryLabel: m.data.productCategories[record.category],
      description: copy?.description,
    }
  })
}

export interface ProductCategoryGroup {
  id: ProductCategoryId
  label: string
  products: Product[]
}

export function buildProductCategories(m: Messages): ProductCategoryGroup[] {
  const products = buildProducts(m)
  return productCategoryIds.map((id) => ({
    id,
    label: m.data.productCategories[id],
    products: products.filter((product) => product.category === id),
  }))
}

export function getProduct(m: Messages, slug: string): Product | undefined {
  return buildProducts(m).find((product) => product.slug === slug)
}

export function getRelatedProducts(m: Messages, product: Product, limit = 3): Product[] {
  return buildProducts(m)
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, limit)
}

export function getRelatedTechnologies(m: Messages, technology: Technology, limit = 3): Technology[] {
  return buildTechnologies(m)
    .filter((item) => item.category === technology.category && item.id !== technology.id)
    .slice(0, limit)
}

// ============================================
// CERTIFICATES
// ============================================

export function buildCertificates(m: Messages) {
  return certificateRecords.map((record) => {
    const copy = m.partnerBadge.certificates[record.id]
    return { id: record.id, image: record.image, ...copy }
  })
}
