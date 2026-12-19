import en from "./messages/en"
import ar from "./messages/ar"
import type { Locale } from "./config"

export type Messages = typeof en

export const messagesByLocale: Record<Locale, Messages> = { en, ar }

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale] ?? messagesByLocale.en
}

/** Replace {name} placeholders in a copy string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
  )
}

export type { Locale }
export { locales, defaultLocale, localeDirection, localeNames, localeShortNames, localeHtmlLang, localeOgLocale, localeCookieName, isLocale, otherLocale, localePath, stripLocale } from "./config"
