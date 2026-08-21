import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'

type L = Record<Locale, string>

/* ==========================================================================
   FAALIYET ALANI
   Kaptan uyarisi: yapilamayacak cografya yazilmaz. Ilk etapta Ege, Akdeniz
   ve Marmara kiyilari.
   ========================================================================== */
export const coverage: L = {
  tr: 'Ege, Akdeniz ve Marmara kıyılarında çalışıyoruz.',
  en: 'We work along the Aegean, Mediterranean and Marmara coasts.',
}

export const coverageShort: L = {
  tr: 'Ege · Akdeniz · Marmara',
  en: 'Aegean · Mediterranean · Marmara',
}

/* ==========================================================================
   HIZMETLER
   ========================================================================== */
export type Service = {
  key: PageKey
  no: string
  title: L
  promise: L
  summary: L
}

export const services: Service[] = [
  {
    key: 'delivery',
    no: '01',
    title: { tr: 'Yat Transferi', en: 'Yacht Delivery' },
    promise: {
      tr: 'Yatınızı, siz gemide olmadan, ehliyetli ekiple gideceği limana götürüyoruz.',
      en: 'We take your yacht to her destination with a qualified crew, without you needing to be aboard.',
    },
    summary: {
      tr: 'Sefer öncesi tekne kontrolü, hava penceresi seçimi, rota planı ve varışta teslim. Sefer boyunca pozisyon ve durum bilgisi düzenli olarak paylaşılır.',
      en: 'Pre-departure inspection, weather-window selection, passage plan and handover on arrival, with position and status reported regularly throughout.',
    },
  },
  {
    key: 'crew',
    no: '02',
    title: { tr: 'Yat Personeli', en: 'Yacht Crew' },
    promise: {
      tr: 'Belgeli kaptan ve mürettebat — sezonluk, sefer bazlı veya gün bazlı.',
      en: 'Certificated masters and crew — by season, by passage or by the day.',
    },
    summary: {
      tr: 'Yatınız için kaptan, makinist, mürettebat ve aşçı temini. Belge geçerliliği, deneyim ve tekne tipine uygunluk sahaya çıkmadan önce doğrulanır.',
      en: 'Masters, engineers, deckhands and cooks for your yacht. Certificate validity, experience and suitability for the vessel type are verified before anyone goes aboard.',
    },
  },
  {
    key: 'maintenance',
    no: '03',
    title: { tr: 'Bakım ve Revizyon', en: 'Servicing & Overhaul' },
    promise: {
      tr: 'Periyodik bakımı geçilen makine, revizyonla geri gelir.',
      en: 'An engine that misses its service comes back as an overhaul.',
    },
    summary: {
      tr: 'Periyodik bakım, motor revizyonu, makine ekspertizi ve yedek parça tedariği. Makine işlerinde işçilik garantisi altı ay; yapılan iş fotoğrafla raporlanır.',
      en: 'Scheduled servicing, engine overhaul, machinery survey and spare parts supply. Six-month workmanship warranty on engine work, with every job photographed.',
    },
  },
]

/* ==========================================================================
   TEKNE TIPLERI - teklif ve hizmet sayfalarinda kullanilir
   ========================================================================== */
export const vesselTypes: { name: L; note: L }[] = [
  {
    name: { tr: 'Motor yat', en: 'Motor yacht' },
    note: {
      tr: 'Fly ve sedan tipler; makine saatleri ve yakıt planlaması sefer süresini belirler.',
      en: 'Flybridge and sedan types; engine hours and fuel planning govern the passage.',
    },
  },
  {
    name: { tr: 'Yelkenli yat', en: 'Sailing yacht' },
    note: {
      tr: 'Tek ve çift direkli; rüzgâr penceresi ve donanım durumu öncelikli.',
      en: 'Sloops and ketches; the wind window and rig condition come first.',
    },
  },
  {
    name: { tr: 'Katamaran', en: 'Catamaran' },
    note: {
      tr: 'Geniş kiriş ve sığ draft; marina bağlama yeri önceden teyit edilir.',
      en: 'Wide beam and shallow draft; berth availability is confirmed in advance.',
    },
  },
  {
    name: { tr: 'Gulet', en: 'Gulet' },
    note: {
      tr: 'Ahşap tekneler; makine erişimi ve mürettebat ihtiyacı ayrı planlanır.',
      en: 'Timber boats; engine access and crew requirements are planned separately.',
    },
  },
]

/* ==========================================================================
   KISA ACIKLAMALAR - "Ilgili sayfalar" kartlarinda kullanilir
   ========================================================================== */
export const pageBlurbs: Partial<Record<PageKey, L>> = {
  company: {
    tr: 'Kim olduğumuz ve işi hangi disiplinle yürüttüğümüz.',
    en: 'Who we are and the discipline behind the work.',
  },
  operations: {
    tr: 'Yürüttüğümüz seferlerden kısa saha kayıtları.',
    en: 'Short field records from the passages we have run.',
  },
  insights: {
    tr: 'Hava penceresi, makine bakımı ve belge konularında notlar.',
    en: 'Notes on weather windows, engine care and certification.',
  },
  contact: {
    tr: 'Doğrudan iletişim ve teklif kanalları.',
    en: 'Direct contact and quotation channels.',
  },
  serviceRequest: {
    tr: 'Tekne bilgisi, güzergâh ve tarihle teklif isteyin.',
    en: 'Request a quote with vessel details, route and dates.',
  },
}

export function blurbFor(key: PageKey, locale: Locale): string | undefined {
  const service = services.find((s) => s.key === key)
  if (service) return service.promise[locale]
  return pageBlurbs[key]?.[locale]
}
