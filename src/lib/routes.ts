import type { Locale } from '@/content/site'

/**
 * ============================================================================
 *  ROTA HARITASI - TR/EN yerellestirilmis URL'ler
 * ============================================================================
 *  Rapor bolum 12 (SEO): her ticari arama niyeti icin ayri landing page ve
 *  dile gore anlamli slug. Ornek: /tr/gemi-kiralama <-> /en/ship-chartering
 *  Ayni pageKey'in iki dildeki karsiligi hreflang icin otomatik eslesir.
 * ============================================================================
 */

export type PageKey =
  | 'home'
  | 'company'
  | 'chartering'
  | 'shipbroking'
  | 'projectCargo'
  | 'marineServices'
  | 'towage'
  | 'escortTowage'
  | 'salvage'
  | 'cargoes'
  | 'operatingAreas'
  | 'operations'
  | 'insights'
  | 'contact'
  | 'requestCharter'
  | 'marineAssistance'
  | 'credits'

type RouteDef = {
  slug: Record<Locale, string>
  nav: Record<Locale, string>
  /** Ana menude gorunur mu, hangi grup altinda */
  menu?: 'top' | 'services' | 'company'
  /** sitemap oncelik */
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
  chartering: {
    slug: { tr: 'gemi-kiralama', en: 'ship-chartering' },
    nav: { tr: 'Gemi Kiralama', en: 'Ship Chartering' },
    menu: 'services',
    priority: 0.9,
  },
  shipbroking: {
    slug: { tr: 'gemi-brokerligi', en: 'ship-brokerage' },
    nav: { tr: 'Gemi Brokerliği', en: 'Ship Brokerage' },
    menu: 'services',
    priority: 0.9,
  },
  projectCargo: {
    slug: { tr: 'proje-yuku-tasimaciligi', en: 'project-cargo' },
    nav: { tr: 'Proje Yükü', en: 'Project Cargo' },
    menu: 'services',
    priority: 0.9,
  },
  marineServices: {
    slug: { tr: 'deniz-hizmetleri', en: 'marine-services' },
    nav: { tr: 'Deniz Hizmetleri', en: 'Marine Services' },
    menu: 'services',
    priority: 0.9,
  },
  towage: {
    slug: { tr: 'yedekleme-hizmetleri', en: 'towage-services' },
    nav: { tr: 'Yedekleme (Towage)', en: 'Towage Services' },
    menu: 'services',
    priority: 0.8,
  },
  escortTowage: {
    slug: { tr: 'refakat-hizmeti', en: 'escort-towage' },
    nav: { tr: 'Refakat (Escort)', en: 'Escort Towage' },
    menu: 'services',
    priority: 0.8,
  },
  salvage: {
    slug: { tr: 'kurtarma-ve-acil-mudahale', en: 'salvage-emergency-response' },
    nav: { tr: 'Kurtarma & Acil Müdahale', en: 'Salvage & Emergency' },
    menu: 'services',
    priority: 0.8,
  },
  cargoes: {
    slug: { tr: 'yukler', en: 'cargoes' },
    nav: { tr: 'Yükler', en: 'Cargoes' },
    menu: 'top',
    priority: 0.8,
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
  requestCharter: {
    slug: { tr: 'charter-talebi', en: 'request-a-charter' },
    nav: { tr: 'Charter Talebi', en: 'Request a Charter' },
    priority: 0.9,
  },
  marineAssistance: {
    slug: { tr: 'deniz-destek-talebi', en: 'marine-assistance-request' },
    nav: { tr: 'Deniz Destek Talebi', en: 'Marine Assistance' },
    priority: 0.9,
  },
  credits: {
    slug: { tr: 'gorsel-kaynaklari', en: 'image-credits' },
    nav: { tr: 'Görsel Kaynakları', en: 'Image Credits' },
    priority: 0.2,
  },
}

export const pageKeys = Object.keys(routes) as PageKey[]

/** Bir sayfanin belirli dildeki tam yolu. Ornek: href('chartering','en') -> /en/ship-chartering */
export function href(key: PageKey, locale: Locale): string {
  const slug = routes[key].slug[locale]
  return slug ? `/${locale}/${slug}` : `/${locale}`
}

/** URL slug'indan pageKey cozumleme (dinamik route icin) */
export function keyFromSlug(slug: string, locale: Locale): PageKey | null {
  for (const key of pageKeys) {
    if (routes[key].slug[locale] === slug) return key
  }
  return null
}

/** Dil degistirici: mevcut sayfanin diger dildeki karsiligi */
export function alternateHref(key: PageKey, target: Locale): string {
  return href(key, target)
}

export function menuGroup(group: 'top' | 'services' | 'company'): PageKey[] {
  return pageKeys.filter((k) => routes[k].menu === group)
}
