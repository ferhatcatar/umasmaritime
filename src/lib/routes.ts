import type { Locale } from '@/content/site'

/**
 * ============================================================================
 *  ROTA HARITASI - TR/EN yerellestirilmis URL'ler
 * ============================================================================
 *  Konumlandirma: romorkor ile refakat ve yedekleme, deneme testleri,
 *  personel temini ve acil mudahale.
 *  Chartering / brokerlik / proje yuku / yuk sayfalari kaldirilmistir.
 * ============================================================================
 */

export type PageKey =
  | 'home'
  | 'company'
  | 'marineServices'
  | 'escortTowage'
  | 'towage'
  | 'trials'
  | 'crewing'
  | 'emergency'
  | 'operatingAreas'
  | 'operations'
  | 'insights'
  | 'contact'
  | 'serviceRequest'
  | 'emergencyRequest'
  | 'credits'

type RouteDef = {
  slug: Record<Locale, string>
  nav: Record<Locale, string>
  menu?: 'top' | 'services' | 'company'
  priority: number
}

export const routes: Record<PageKey, RouteDef> = {
  home: {
    slug: { tr: '', en: '' },
    nav: { tr: 'Ana Sayfa', en: 'Home' },
    priority: 1.0,
  },
  company: {
    slug: { tr: 'kurumsal', en: 'company' },
    nav: { tr: 'Kurumsal', en: 'Company' },
    menu: 'top',
    priority: 0.7,
  },
  marineServices: {
    slug: { tr: 'deniz-hizmetleri', en: 'marine-services' },
    nav: { tr: 'Deniz Hizmetleri', en: 'Marine Services' },
    menu: 'services',
    priority: 0.9,
  },
  escortTowage: {
    slug: { tr: 'refakat-hizmeti', en: 'escort-towage' },
    nav: { tr: 'Refakat (Escort)', en: 'Escort Towage' },
    menu: 'services',
    priority: 1.0,
  },
  towage: {
    slug: { tr: 'yedekleme-hizmetleri', en: 'towage-services' },
    nav: { tr: 'Yedekleme (Towage)', en: 'Towage Services' },
    menu: 'services',
    priority: 1.0,
  },
  trials: {
    slug: { tr: 'deneme-testleri', en: 'sea-trials' },
    nav: { tr: 'Deneme Testleri', en: 'Trials & Testing' },
    menu: 'services',
    priority: 0.9,
  },
  crewing: {
    slug: { tr: 'personel-temini', en: 'crew-supply' },
    nav: { tr: 'Personel Temini', en: 'Crew Supply' },
    menu: 'services',
    priority: 0.9,
  },
  emergency: {
    slug: { tr: 'acil-mudahale', en: 'emergency-response' },
    nav: { tr: 'Acil Müdahale', en: 'Emergency Response' },
    menu: 'services',
    priority: 0.9,
  },
  operatingAreas: {
    slug: { tr: 'operasyon-bolgeleri', en: 'operating-areas' },
    nav: { tr: 'Operasyon Bölgeleri', en: 'Operating Areas' },
    menu: 'top',
    priority: 0.8,
  },
  operations: {
    slug: { tr: 'operasyonlar', en: 'operations' },
    nav: { tr: 'Operasyonlar', en: 'Operations' },
    menu: 'company',
    priority: 0.6,
  },
  insights: {
    slug: { tr: 'bilgi-merkezi', en: 'insights' },
    nav: { tr: 'Bilgi Merkezi', en: 'Insights' },
    menu: 'company',
    priority: 0.6,
  },
  contact: {
    slug: { tr: 'iletisim', en: 'contact' },
    nav: { tr: 'İletişim', en: 'Contact' },
    menu: 'top',
    priority: 0.8,
  },
  serviceRequest: {
    slug: { tr: 'teklif-talebi', en: 'request-a-quote' },
    nav: { tr: 'Teklif Talebi', en: 'Request a Quote' },
    priority: 0.9,
  },
  emergencyRequest: {
    slug: { tr: 'acil-mudahale-talebi', en: 'emergency-request' },
    nav: { tr: 'Acil Müdahale Talebi', en: 'Emergency Request' },
    priority: 0.9,
  },
  credits: {
    slug: { tr: 'gorsel-kaynaklari', en: 'image-credits' },
    nav: { tr: 'Görsel Kaynakları', en: 'Image Credits' },
    priority: 0.2,
  },
}

export const pageKeys = Object.keys(routes) as PageKey[]

export function href(key: PageKey, locale: Locale): string {
  const slug = routes[key].slug[locale]
  return slug ? `/${locale}/${slug}` : `/${locale}`
}

export function keyFromSlug(slug: string, locale: Locale): PageKey | null {
  for (const key of pageKeys) {
    if (routes[key].slug[locale] === slug) return key
  }
  return null
}

export function alternateHref(key: PageKey, target: Locale): string {
  return href(key, target)
}

export function menuGroup(group: 'top' | 'services' | 'company'): PageKey[] {
  return pageKeys.filter((k) => routes[k].menu === group)
}
