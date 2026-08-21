import type { Locale } from '@/content/site'

/**
 * Talep formunun alan tanimlari.
 * Genel iletisim formu degil; tekne, guzergah ve tarih soran is odakli form.
 */

export type FieldType = 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea' | 'select'

export type Field = {
  name: string
  label: Record<Locale, string>
  type: FieldType
  required?: boolean
  placeholder?: Record<Locale, string>
  hint?: Record<Locale, string>
  options?: { value: string; label: Record<Locale, string> }[]
  /** Grid icinde kapladigi kolon sayisi (12'lik grid) */
  span?: 4 | 6 | 12
}

export type FieldGroup = {
  title: Record<Locale, string>
  description?: Record<Locale, string>
  fields: Field[]
}

/* -------------------------------------------------------------------------
   TEKLIF TALEBI - transfer / personel / bakim
   ------------------------------------------------------------------------- */
export const quoteForm: FieldGroup[] = [
  {
    title: { tr: 'Ne için yazıyorsunuz?', en: 'What is this about?' },
    fields: [
      {
        name: 'serviceType',
        label: { tr: 'Talep edilen hizmet', en: 'Service required' },
        type: 'select',
        required: true,
        span: 6,
        options: [
          { value: 'delivery', label: { tr: 'Yat transferi', en: 'Yacht delivery' } },
          { value: 'crew', label: { tr: 'Yat personeli', en: 'Yacht crew' } },
          { value: 'service', label: { tr: 'Periyodik bakım', en: 'Scheduled servicing' } },
          { value: 'overhaul', label: { tr: 'Motor revizyonu', en: 'Engine overhaul' } },
          { value: 'survey', label: { tr: 'Makine ekspertizi', en: 'Machinery survey' } },
          { value: 'parts', label: { tr: 'Yedek parça', en: 'Spare parts' } },
          { value: 'other', label: { tr: 'Diğer', en: 'Other' } },
        ],
      },
      {
        name: 'timing',
        label: { tr: 'Ne zaman?', en: 'When?' },
        type: 'select',
        required: true,
        span: 6,
        options: [
          { value: 'urgent', label: { tr: 'Bu ay içinde', en: 'Within this month' } },
          { value: 'soon', label: { tr: '1-3 ay içinde', en: 'In 1-3 months' } },
          { value: 'season', label: { tr: 'Gelecek sezon', en: 'Next season' } },
          { value: 'planning', label: { tr: 'Henüz araştırıyorum', en: 'Still exploring' } },
        ],
      },
    ],
  },
  {
    title: { tr: 'Tekne bilgileri', en: 'Vessel details' },
    description: {
      tr: 'Bunlar elimizde olduğunda gerçekçi bir süre ve fiyat verebiliriz; olmadığında verilen rakam tahmin olur.',
      en: 'With these in hand we can give a realistic duration and price; without them any figure is a guess.',
    },
    fields: [
      {
        name: 'vesselName',
        label: { tr: 'Tekne adı', en: 'Vessel name' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Varsa', en: 'If applicable' },
      },
      {
        name: 'vesselType',
        label: { tr: 'Tekne tipi', en: 'Vessel type' },
        type: 'select',
        required: true,
        span: 6,
        options: [
          { value: 'motor', label: { tr: 'Motor yat', en: 'Motor yacht' } },
          { value: 'sail', label: { tr: 'Yelkenli yat', en: 'Sailing yacht' } },
          { value: 'catamaran', label: { tr: 'Katamaran', en: 'Catamaran' } },
          { value: 'gulet', label: { tr: 'Gulet', en: 'Gulet' } },
          { value: 'other', label: { tr: 'Diğer', en: 'Other' } },
        ],
      },
      {
        name: 'makeModel',
        label: { tr: 'Marka ve model', en: 'Make and model' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Örn. Beneteau Oceanis 46', en: 'e.g. Beneteau Oceanis 46' },
      },
      {
        name: 'length',
        label: { tr: 'Boy ve yapım yılı', en: 'Length and year' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Örn. 14 m / 2016', en: 'e.g. 14 m / 2016' },
      },
      {
        name: 'location',
        label: { tr: 'Tekne şu an nerede?', en: 'Where is she now?' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Marina veya liman', en: 'Marina or port' },
      },
      {
        name: 'destination',
        label: { tr: 'Varış noktası', en: 'Destination' },
        type: 'text',
        span: 6,
        hint: {
          tr: 'Transfer talebiyse doldurun; personel veya bakım talebinde boş bırakabilirsiniz.',
          en: 'Fill in for a delivery; leave blank for crew or maintenance enquiries.',
        },
      },
      {
        name: 'condition',
        label: { tr: 'Teknik durum', en: 'Technical condition' },
        type: 'textarea',
        span: 12,
        hint: {
          tr: 'Son bakım tarihi, bilinen arıza veya kısıt. Tekne uzun süredir bekliyorsa bunu belirtin.',
          en: 'Last service, any known faults or limitations. Say so if she has been laid up for a while.',
        },
      },
    ],
  },
  {
    title: { tr: 'Talebiniz', en: 'Your request' },
    fields: [
      {
        name: 'notes',
        label: { tr: 'Ne yapılmasını istiyorsunuz?', en: 'What would you like done?' },
        type: 'textarea',
        required: true,
        span: 12,
        placeholder: {
          tr: 'Transfer için tarih ve güzergâh; personel için görev ve süre; bakım/revizyon için makine markası, modeli ve çalışma saati.',
          en: 'For a delivery: dates and route. For crew: position and duration. For servicing or overhaul: engine make, model and running hours.',
        },
      },
      {
        name: 'insurance',
        label: { tr: 'Sigorta durumu', en: 'Insurance' },
        type: 'text',
        span: 12,
        hint: {
          tr: 'Transfer talebiyse: mevcut poliçe transfer seferini kapsıyor mu? Bilmiyorsanız birlikte bakarız.',
          en: 'For a delivery: does the current policy cover a delivery passage? If you are unsure, we will look at it together.',
        },
      },
    ],
  },
  {
    title: { tr: 'İletişim bilgileri', en: 'Contact details' },
    fields: [
      { name: 'contactName', label: { tr: 'Ad Soyad', en: 'Full name' }, type: 'text', required: true, span: 6 },
      { name: 'company', label: { tr: 'Şirket', en: 'Company' }, type: 'text', span: 6, placeholder: { tr: 'Varsa', en: 'If applicable' } },
      { name: 'email', label: { tr: 'E-posta', en: 'Email' }, type: 'email', required: true, span: 6 },
      { name: 'phone', label: { tr: 'Telefon', en: 'Phone' }, type: 'tel', required: true, span: 6 },
    ],
  },
]

export const MAX_FILES = 3
export const MAX_TOTAL_BYTES = 8 * 1024 * 1024
