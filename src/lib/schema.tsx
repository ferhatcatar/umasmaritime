import { site, type Locale } from '@/content/site'
import { href, routes, type PageKey } from '@/lib/routes'
import { services } from '@/content/taxonomy'

/** Rapor bolum 15/6: schema + teknik SEO */

export function organizationSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.legalName,
    alternateName: `${site.brand} ${site.brandSuffix}`,
    url: `${site.url}${href('home', locale)}`,
    description: site.tagline[locale],
    ...(site.foundedYear ? { foundingDate: String(site.foundedYear) } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: site.contact.phone247,
        contactType: 'emergency',
        availableLanguage: ['Turkish', 'English'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      },
      {
        '@type': 'ContactPoint',
        telephone: site.contact.phone,
        email: site.contact.email,
        contactType: 'sales',
        availableLanguage: ['Turkish', 'English'],
      },
    ],
    sameAs: [site.social.linkedin, site.social.instagram].filter(Boolean),
  }
}

export function websiteSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}${href('home', locale)}`,
    name: `${site.brand} ${site.brandSuffix}`,
    inLanguage: locale,
    publisher: { '@id': `${site.url}/#organization` },
  }
}

export function serviceSchema(key: PageKey, locale: Locale) {
  const svc = services.find((s) => s.key === key)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: svc ? svc.title[locale] : routes[key].nav[locale],
    description: svc?.summary[locale],
    serviceType: routes[key].nav.en,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'Türkiye' },
      { '@type': 'Place', name: 'Black Sea' },
      { '@type': 'Place', name: 'Mediterranean Sea' },
    ],
    url: `${site.url}${href(key, locale)}`,
  }
}

export function breadcrumbSchema(key: PageKey, locale: Locale) {
  const items = [
    { name: locale === 'tr' ? 'Ana Sayfa' : 'Home', url: `${site.url}${href('home', locale)}` },
  ]
  if (key !== 'home') {
    items.push({ name: routes[key].nav[locale], url: `${site.url}${href(key, locale)}` })
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
