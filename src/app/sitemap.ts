import type { MetadataRoute } from 'next'
import { site, locales } from '@/content/site'
import { href, pageKeys, routes } from '@/lib/routes'

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const key of pageKeys) {
    for (const locale of locales) {
      entries.push({
        url: `${site.url}${href(key, locale)}`,
        changeFrequency: key === 'home' || key === 'insights' ? 'weekly' : 'monthly',
        priority: routes[key].priority,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${site.url}${href(key, l)}`]),
          ),
        },
      })
    }
  }

  return entries
}
