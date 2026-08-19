import type { Locale } from './site'

/**
 * Sitede tekrar eden arayuz metinleri.
 * Rapor bolum 11: TR ve EN birebir makine cevirisi degil; her dil kendi
 * profesyonel denizcilik terminolojisi ile yazilmistir.
 */
export const ui = {
  skipToContent: { tr: 'İçeriğe geç', en: 'Skip to content' },
  menu: { tr: 'Menü', en: 'Menu' },
  close: { tr: 'Kapat', en: 'Close' },
  services: { tr: 'Hizmetler', en: 'Services' },
  allServices: { tr: 'Tüm hizmetler', en: 'All services' },
  language: { tr: 'Dil', en: 'Language' },

  requestCharter: { tr: 'Charter Talebi Gönder', en: 'Request a Charter' },
  requestCharterShort: { tr: 'Charter Talebi', en: 'Request a Charter' },
  marineAssistance: { tr: 'Deniz Destek Talebi', en: 'Marine Assistance' },
  marineAssistanceShort: { tr: 'Deniz Desteği', en: 'Marine Assistance' },
  contactUs: { tr: 'Bize ulaşın', en: 'Contact us' },
  learnMore: { tr: 'Detaylar', en: 'Learn more' },
  readMore: { tr: 'Devamını oku', en: 'Read more' },
  backToServices: { tr: 'Hizmetlere dön', en: 'Back to services' },

  emergencyLine: { tr: '7/24 Operasyon Hattı', en: '24/7 Operations Line' },
  emergencyNote: {
    tr: 'Acil deniz desteği ve operasyonel talepler için gün ve saat fark etmeksizin ulaşabilirsiniz.',
    en: 'Reachable at any hour for urgent marine assistance and operational requests.',
  },

  phone: { tr: 'Telefon', en: 'Phone' },
  email: { tr: 'E-posta', en: 'Email' },
  address: { tr: 'Adres', en: 'Address' },
  whatsapp: { tr: 'WhatsApp', en: 'WhatsApp' },

  footerNote: {
    tr: 'Tüm hizmetler geçerli sözleşme şartlarına ve yürürlükteki denizcilik mevzuatına tabidir.',
    en: 'All services are subject to applicable contract terms and prevailing maritime regulations.',
  },
  rights: { tr: 'Tüm hakları saklıdır.', en: 'All rights reserved.' },

  breadcrumbHome: { tr: 'Ana Sayfa', en: 'Home' },
  onThisPage: { tr: 'Bu sayfada', en: 'On this page' },
  relatedServices: { tr: 'İlgili hizmetler', en: 'Related services' },

  /* ---------------- Formlar ---------------- */
  form: {
    requiredMark: { tr: 'zorunlu', en: 'required' },
    optional: { tr: 'opsiyonel', en: 'optional' },
    submit: { tr: 'Talebi Gönder', en: 'Submit Request' },
    submitting: { tr: 'Gönderiliyor…', en: 'Submitting…' },
    successTitle: { tr: 'Talebiniz alındı', en: 'Request received' },
    successBody: {
      tr: 'Operasyon ekibimiz talebinizi inceleyip en kısa sürede dönüş yapacaktır. Acil durumlarda lütfen 7/24 operasyon hattımızı arayın.',
      en: 'Our operations team will review your request and respond shortly. For urgent matters, please call our 24/7 operations line.',
    },
    errorTitle: { tr: 'Talep gönderilemedi', en: 'Could not submit request' },
    errorBody: {
      tr: 'Bir sorun oluştu. Lütfen tekrar deneyin veya doğrudan e-posta ile ulaşın.',
      en: 'Something went wrong. Please try again or contact us directly by email.',
    },
    newRequest: { tr: 'Yeni talep oluştur', en: 'Submit another request' },
    fileHint: {
      tr: 'PDF, resim veya belge — en fazla 3 dosya, toplam 8 MB.',
      en: 'PDF, image or document — up to 3 files, 8 MB total.',
    },
    privacy: {
      tr: 'Gönderdiğiniz bilgiler yalnızca talebinizin değerlendirilmesi amacıyla kullanılır.',
      en: 'The information you submit is used solely to evaluate your request.',
    },
    consent: {
      tr: 'Talebimin değerlendirilmesi için iletişim bilgilerimin işlenmesini kabul ediyorum.',
      en: 'I consent to my contact details being processed to evaluate this request.',
    },
    selectPlaceholder: { tr: 'Seçiniz', en: 'Select' },
  },
} as const

type Dict = Record<Locale, string>

export function t(entry: Dict, locale: Locale): string {
  return entry[locale]
}
