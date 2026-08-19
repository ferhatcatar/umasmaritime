import type { Metadata } from 'next'
import { site, locales, localeMeta, type Locale } from '@/content/site'
import { href, type PageKey } from '@/lib/routes'
import { seo } from '@/content/seo'

/**
 * Her sayfa icin canonical + hreflang + Open Graph uretir.
 * Rapor bolum 11: TR/EN ayni bilgi mimarisi, karsilikli hreflang eslesmesi.
 */
export function buildMetadata(key: PageKey, locale: Locale): Metadata {
  const entry = seo[key][locale]
  const path = href(key, locale)

  const languages: Record<string, string> = {}
  for (const l of locales) languages[localeMeta[l].htmlLang] = href(key, l)
  languages['x-default'] = href(key, 'en')

  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    alternates: { canonical: path, languages },
    openGraph: {
      type: 'website',
      title: entry.title,
      description: entry.description,
      url: path,
      siteName: `${site.brand} ${site.brandSuffix}`,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.title,
      description: entry.description,
    },
    robots: { index: true, follow: true },
  }
}
