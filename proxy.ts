import { NextResponse, type NextRequest } from "next/server"
import { defaultLocale, isLocale, localeCookieName, type Locale } from "@/lib/i18n/config"

const PUBLIC_FILE = /\.(?:png|jpe?g|gif|svg|webp|avif|ico|mp4|webm|mp3|txt|xml|json|webmanifest|woff2?|ttf|otf)$/i

function fromAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=")
      return { tag: tag.trim().toLowerCase(), q: q ? Number(q) : 1 }
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q)

  for (const entry of ranked) {
    const base = entry.tag.split("-")[0]
    if (isLocale(base)) return base
  }
  return null
}

/**
 * Every page lives under /en or /ar. A request without a locale prefix is
 * redirected to the visitor's language: their saved choice first, then the
 * browser's Accept-Language, then English.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next()
  }

  const maybeLocale = pathname.split("/")[1]

  if (isLocale(maybeLocale)) {
    const response = NextResponse.next()
    if (request.cookies.get(localeCookieName)?.value !== maybeLocale) {
      response.cookies.set(localeCookieName, maybeLocale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      })
    }
    return response
  }

  const saved = request.cookies.get(localeCookieName)?.value
  const locale = isLocale(saved)
    ? saved
    : fromAcceptLanguage(request.headers.get("accept-language")) ?? defaultLocale

  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images|videos|favicon.ico).*)"],
}
