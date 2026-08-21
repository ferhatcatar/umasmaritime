/**
 * ============================================================================
 *  SIRKET BILGILERI - TEK KAYNAK
 * ============================================================================
 *  Sitedeki tum sirket adi, iletisim ve kurumsal veriler BU DOSYADAN gelir.
 *  Gercek bilgiler netlestiginde sadece burayi guncellemek yeterlidir.
 *
 *  !! TODO isaretli alanlar placeholder'dir - yayina almadan once doldurun.
 *  !! Benchmark raporu uyarisi: olmayan rakam / olmayan hizmet YAZILMAZ.
 * ============================================================================
 */

export const site = {
  /** TODO: Tam ticari unvan (A.S. / Ltd. Sti. eki dahil) */
  legalName: 'UMAS Maritime',
  /** Sitede gorunen kisa marka adi */
  brand: 'UMAS',
  brandSuffix: 'MARITIME',

  /** Cati kimlik: yat hizmetleri ekseninde */
  tagline: {
    tr: 'Yat Transferi, Personel ve Teknik Servis',
    en: 'Yacht Delivery, Crew and Technical Support',
  },

  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.umasmaritime.com',

  contact: {
    /** TODO */
    phone: '+90 000 000 00 00',
    /** TODO: 24/7 operasyon hatti - rapor: bu numara one cikarilmali */
    phone247: '+90 000 000 00 00',
    /** TODO: WhatsApp - sadece rakam, + ve bosluk olmadan */
    whatsapp: '900000000000',
    /** Sitede gorunen TEK adres. Kisi adi veya bolum adresi yayinlanmaz. */
    email: 'info@umasmaritime.com',
  },

  /**
   * Talep formunun dusecegi kutu. Yalnizca sunucu tarafinda kullanilir,
   * sayfalarda hicbir yerde gosterilmez.
   * Uretimde REQUEST_INBOX_EMAIL ortam degiskeni bunu ezer; o degisken
   * virgulle ayrilmis birden fazla adres kabul eder.
   */
  requestInbox: 'info@umasmaritime.com',

  address: {
    /** TODO */
    street: 'Örnek Mah. Örnek Cad. No: 1',
    district: 'Kadıköy',
    city: 'İstanbul',
    postalCode: '34000',
    country: 'Türkiye',
    countryCode: 'TR',
    /** TODO: Google Maps koordinati */
    geo: { lat: 40.9903, lng: 29.0245 },
  },

  /** TODO: Sadece gercekten var olan hesaplari birakin, digerlerini silin. */
  social: {
    linkedin: '',
    instagram: '',
  },

  /** TODO: Sadece gercek uyeliklerinizi yazin. Yoksa bos birakin - bos ise gorunmez. */
  memberships: [] as { name: string; note?: string }[],

  /**
   * TODO: Rapor uyarisi - "olmayan filo/operasyon rakamlari kullanmak" yasak.
   * Gercek rakam yoksa bu dizi BOS kalmali; site otomatik olarak bu bolumu gizler.
   * Ornek dolum: { value: '350+', tr: 'tamamlanan sefer', en: 'completed voyages' }
   */
  facts: [] as { value: string; tr: string; en: string }[],

  /** TODO: Kurulus yili - yoksa null birakin */
  foundedYear: null as number | null,
} as const

export type Locale = 'tr' | 'en'
export const locales: Locale[] = ['tr', 'en']
export const defaultLocale: Locale = 'tr'

export const localeMeta: Record<Locale, { label: string; htmlLang: string; ogLocale: string }> = {
  tr: { label: 'Türkçe', htmlLang: 'tr-TR', ogLocale: 'tr_TR' },
  en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US' },
}
