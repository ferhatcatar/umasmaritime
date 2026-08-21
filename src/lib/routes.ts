import type { Locale } from '@/content/site'

/**
 * ============================================================================
 *  ROTA HARITASI - TR/EN yerellestirilmis URL'ler
 * ============================================================================
 *  Kapsam (19.08.2026): YAT HIZMETLERI
 *    1. Yat transferi (delivery) - Ege, Akdeniz ve Marmara kiyilari
 *    2. Yat personeli / uzman ekip tedarigi
 *    3. Periyodik bakim, motor revizyonu, ekspertiz ve yedek parca
 *
 *  KAPSAM DISI - sitede iddia edilmez:
 *    - Refakat (escort): Turk karasularinda pilotaj teskilatlari ve Kiyi
 *      Emniyeti yetkisindedir; kabotaj geregi Turk bayrakli romorkor sarttir.
 *    - Acil mudahale / kurtarma: ayni yetki alani.
 *    - Yedekleme (towage) ve deneme testleri: ilerleyen asamada
 *      degerlendirilecek, su an sitede yer almaz.
 * ============================================================================
 */

export type PageKey =
  | 'home'
  | 'company'
  | 'delivery'
  | 'crew'
  | 'maintenance'
  | 'operations'
  | 'insights'
  | 'contact'
  | 'serviceRequest'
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
  delivery: {
    slug: { tr: 'yat-transferi', en: 'yacht-delivery' },
    nav: { tr: 'Yat Transferi', en: 'Yacht Delivery' },
    menu: 'services',
    priority: 1.0,
  },
  crew: {
    slug: { tr: 'yat-personeli', en: 'yacht-crew' },
    nav: { tr: 'Yat Personeli', en: 'Yacht Crew' },
    menu: 'services',
    priority: 1.0,
  },
  maintenance: {
    slug: { tr: 'yat-bakim-onarim', en: 'yacht-maintenance' },
    nav: { tr: 'Bakım ve Revizyon', en: 'Servicing & Overhaul' },
    menu: 'services',
    priority: 1.0,
  },
  operations: {
    slug: { tr: 'seferler', en: 'passages' },
    nav: { tr: 'Seferler', en: 'Passages' },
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
