import type { Locale } from '@/content/site'

/**
 * Talep formlarinin alan tanimlari.
 * Rapor bolum 10: genel iletisim formu degil, is odakli iki ayri talep formu.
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
   A. TEKLIF TALEBI - refakat, yedekleme, test, personel
   ------------------------------------------------------------------------- */
export const quoteForm: FieldGroup[] = [
  {
    title: { tr: 'Operasyon bilgileri', en: 'Operation details' },
    description: {
      tr: 'Uygun römorkörü ve planı belirleyebilmemiz için gereken asgari bilgi budur.',
      en: 'This is the minimum we need to identify the right tug and build the plan.',
    },
    fields: [
      {
        name: 'serviceType',
        label: { tr: 'Talep edilen hizmet', en: 'Service required' },
        type: 'select',
        required: true,
        span: 6,
        options: [
          { value: 'escort', label: { tr: 'Refakat (escort)', en: 'Escort towage' } },
          { value: 'towage', label: { tr: 'Yedekleme / çekme', en: 'Towage' } },
          { value: 'bollard-pull', label: { tr: 'Bollard pull testi', en: 'Bollard pull test' } },
          { value: 'sea-trial', label: { tr: 'Gemi deneme seferi', en: 'Sea trial' } },
          { value: 'standby', label: { tr: 'Standby / hazır bekleme', en: 'Standby' } },
          { value: 'crew', label: { tr: 'Personel temini', en: 'Crew supply' } },
          { value: 'other', label: { tr: 'Diğer', en: 'Other' } },
        ],
      },
      {
        name: 'area',
        label: { tr: 'Operasyon bölgesi / liman', en: 'Area of operation / port' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Örn. İstanbul Boğazı, Tuzla tersaneler bölgesi', en: 'e.g. Istanbul Strait, Tuzla shipyard area' },
      },
      {
        name: 'vesselName',
        label: { tr: 'Gemi / ünite adı', en: 'Vessel or unit name' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Biliniyorsa', en: 'If known' },
      },
      {
        name: 'vesselType',
        label: { tr: 'Gemi / ünite tipi', en: 'Vessel or unit type' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Örn. tanker, mavna, ponton, yüzer vinç', en: 'e.g. tanker, barge, pontoon, floating crane' },
      },
      {
        name: 'dimensions',
        label: { tr: 'LOA / Beam / Draft', en: 'LOA / Beam / Draft' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Örn. 180 m / 28 m / 9,5 m', en: 'e.g. 180 m / 28 m / 9.5 m' },
      },
      {
        name: 'gtDwt',
        label: { tr: 'GT / DWT', en: 'GT / DWT' },
        type: 'text',
        span: 6,
      },
      {
        name: 'startDate',
        label: { tr: 'Planlanan tarih', en: 'Planned date' },
        type: 'date',
        required: true,
        span: 6,
      },
      {
        name: 'duration',
        label: { tr: 'Tahmini süre', en: 'Estimated duration' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Örn. tek geçiş, 3 gün, 2 hafta', en: 'e.g. single transit, 3 days, 2 weeks' },
      },
      {
        name: 'scope',
        label: { tr: 'Operasyonun kapsamı', en: 'Scope of the operation' },
        type: 'textarea',
        span: 12,
        hint: {
          tr: 'Çekme ise başlangıç ve varış noktası; refakat ise geçiş güzergâhı; test ise kapsam; personel ise görev ve vardiya düzeni.',
          en: 'For a tow: origin and destination. For escort: the transit route. For testing: the scope. For crew: rank and watch pattern.',
        },
      },
    ],
  },
  {
    title: { tr: 'Ek bilgi', en: 'Additional information' },
    fields: [
      {
        name: 'notes',
        label: { tr: 'Eklemek istedikleriniz', en: 'Anything else we should know' },
        type: 'textarea',
        span: 12,
        placeholder: {
          tr: 'Tekrarlayan iş, klas/sörveyör gereksinimi, özel ekipman ihtiyacı vb.',
          en: 'Repeat business, class or surveyor requirements, special equipment needs, etc.',
        },
      },
    ],
  },
  {
    title: { tr: 'İletişim bilgileri', en: 'Contact details' },
    fields: [
      { name: 'contactName', label: { tr: 'Ad Soyad', en: 'Full name' }, type: 'text', required: true, span: 6 },
      { name: 'company', label: { tr: 'Şirket', en: 'Company' }, type: 'text', required: true, span: 6 },
      { name: 'email', label: { tr: 'E-posta', en: 'Email' }, type: 'email', required: true, span: 6 },
      { name: 'phone', label: { tr: 'Telefon', en: 'Phone' }, type: 'tel', required: true, span: 6 },
      { name: 'country', label: { tr: 'Ülke', en: 'Country' }, type: 'text', span: 6 },
    ],
  },
]

/* -------------------------------------------------------------------------
   B. ACIL MUDAHALE TALEBI
   ------------------------------------------------------------------------- */
export const emergencyForm: FieldGroup[] = [
  {
    title: { tr: 'Gemi bilgileri', en: 'Vessel details' },
    description: {
      tr: 'Gemi adı, IMO ve pozisyon bilindiği anda değerlendirmeye başlayabiliriz.',
      en: 'With vessel name, IMO and position we can begin assessing immediately.',
    },
    fields: [
      { name: 'vesselName', label: { tr: 'Gemi adı', en: 'Vessel name' }, type: 'text', required: true, span: 6 },
      {
        name: 'imo',
        label: { tr: 'IMO numarası', en: 'IMO number' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: '7 haneli', en: '7 digits' },
      },
      { name: 'flag', label: { tr: 'Bayrak', en: 'Flag' }, type: 'text', span: 4 },
      { name: 'vesselType', label: { tr: 'Gemi tipi', en: 'Vessel type' }, type: 'text', span: 4 },
      { name: 'gtDwt', label: { tr: 'GT / DWT', en: 'GT / DWT' }, type: 'text', span: 4 },
      {
        name: 'loaBeamDraft',
        label: { tr: 'LOA / Beam / Draft', en: 'LOA / Beam / Draft' },
        type: 'text',
        span: 12,
        placeholder: { tr: 'Örn. 180 m / 28 m / 9,5 m', en: 'e.g. 180 m / 28 m / 9.5 m' },
      },
    ],
  },
  {
    title: { tr: 'Durum ve konum', en: 'Position and condition' },
    fields: [
      {
        name: 'position',
        label: { tr: 'Mevcut pozisyon', en: 'Current position' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Enlem/boylam veya liman/demir yeri', en: 'Lat/long or port/anchorage' },
      },
      {
        name: 'destination',
        label: { tr: 'Hedef / gidilecek yer', en: 'Intended destination' },
        type: 'text',
        span: 6,
        placeholder: { tr: 'Liman, tersane veya demir yeri', en: 'Port, yard or anchorage' },
      },
      {
        name: 'requestedService',
        label: { tr: 'Talep edilen hizmet', en: 'Requested service' },
        type: 'select',
        required: true,
        span: 6,
        options: [
          { value: 'emergency-tow', label: { tr: 'Acil çekme / emniyetli bölgeye götürme', en: 'Emergency tow / move to safety' } },
          { value: 'sea-towage', label: { tr: 'Açık deniz yedekleme', en: 'Sea towage' } },
          { value: 'escort', label: { tr: 'Refakat (escort)', en: 'Escort towage' } },
          { value: 'standby', label: { tr: 'Standby / hazır bekleme', en: 'Standby' } },
          { value: 'reconnect', label: { tr: 'Kopan çekme halatının yeniden bağlanması', en: 'Reconnecting a parted tow' } },
          { value: 'other', label: { tr: 'Diğer', en: 'Other' } },
        ],
      },
      {
        name: 'urgency',
        label: { tr: 'Aciliyet', en: 'Urgency' },
        type: 'select',
        required: true,
        span: 6,
        options: [
          { value: 'emergency', label: { tr: 'ACİL — derhal müdahale', en: 'EMERGENCY — immediate response' } },
          { value: 'urgent', label: { tr: 'İvedi — 24 saat içinde', en: 'Urgent — within 24 hours' } },
          { value: 'planned', label: { tr: 'Planlı operasyon', en: 'Planned operation' } },
        ],
      },
      {
        name: 'condition',
        label: { tr: 'Geminin mevcut durumu', en: 'Current condition of the vessel' },
        type: 'textarea',
        required: true,
        span: 12,
        hint: {
          tr: 'Makine ve dümen durumu, su alma, yatıklık, mürettebat durumu, çevresel risk ve yapılan bildirimler.',
          en: 'Machinery and steering status, ingress, list, crew status, environmental risk and any notifications already made.',
        },
      },
    ],
  },
  {
    title: { tr: '7/24 iletişim', en: '24/7 contact' },
    description: {
      tr: 'Bu numaralar operasyon süresince kesintisiz ulaşılabilir olmalıdır.',
      en: 'These numbers must be reachable without interruption for the duration of the operation.',
    },
    fields: [
      { name: 'contactName', label: { tr: 'Ad Soyad', en: 'Full name' }, type: 'text', required: true, span: 6 },
      { name: 'role', label: { tr: 'Görev / sıfat', en: 'Role / capacity' }, type: 'text', span: 6, placeholder: { tr: 'Armatör, operatör, acente, kaptan…', en: 'Owner, operator, agent, master…' } },
      { name: 'company', label: { tr: 'Şirket', en: 'Company' }, type: 'text', span: 6 },
      { name: 'email', label: { tr: 'E-posta', en: 'Email' }, type: 'email', required: true, span: 6 },
      { name: 'phone', label: { tr: 'Telefon (7/24)', en: 'Phone (24/7)' }, type: 'tel', required: true, span: 6 },
      { name: 'altPhone', label: { tr: 'Alternatif numara', en: 'Alternative number' }, type: 'tel', span: 6 },
    ],
  },
]

export const MAX_FILES = 3
export const MAX_TOTAL_BYTES = 8 * 1024 * 1024
