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
   A. REQUEST A CHARTER  (Rapor 10.A)
   ------------------------------------------------------------------------- */
export const charterForm: FieldGroup[] = [
  {
    title: { tr: 'Yük bilgileri', en: 'Cargo details' },
    description: {
      tr: 'Tonaj araştırmasına başlayabilmemiz için gereken asgari bilgi budur.',
      en: 'This is the minimum we need to start the tonnage search.',
    },
    fields: [
      {
        name: 'cargoType',
        label: { tr: 'Yük tipi', en: 'Cargo type' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Örn. sıcak haddelenmiş rulo sac', en: 'e.g. hot rolled steel coils' },
      },
      {
        name: 'quantity',
        label: { tr: 'Miktar', en: 'Quantity' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Örn. 12.000 MT +/- %10', en: 'e.g. 12,000 MT +/- 10%' },
      },
      {
        name: 'loadingPort',
        label: { tr: 'Yükleme limanı', en: 'Loading port' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Liman / ülke', en: 'Port / country' },
      },
      {
        name: 'dischargePort',
        label: { tr: 'Tahliye limanı', en: 'Discharge port' },
        type: 'text',
        required: true,
        span: 6,
        placeholder: { tr: 'Liman / ülke', en: 'Port / country' },
      },
      {
        name: 'laycanFrom',
        label: { tr: 'Laycan başlangıcı', en: 'Laycan from' },
        type: 'date',
        required: true,
        span: 6,
      },
      {
        name: 'laycanTo',
        label: { tr: 'Laycan bitişi', en: 'Laycan to' },
        type: 'date',
        required: true,
        span: 6,
      },
      {
        name: 'dimensions',
        label: { tr: 'Yük ölçüleri / özel gereklilikler', en: 'Cargo dimensions / special requirements' },
        type: 'textarea',
        span: 12,
        hint: {
          tr: 'Gabari dışı parça, ağırlık merkezi, ambalaj biçimi veya elleçleme kısıtı varsa belirtiniz.',
          en: 'Note any out-of-gauge pieces, centre of gravity, packing or handling restrictions.',
        },
      },
      {
        name: 'vesselType',
        label: { tr: 'Tercih edilen gemi tipi', en: 'Preferred vessel type' },
        type: 'select',
        span: 6,
        options: [
          { value: 'no-preference', label: { tr: 'Tercih yok', en: 'No preference' } },
          { value: 'coaster', label: { tr: 'Coaster (1.500–6.000 DWT)', en: 'Coaster (1,500–6,000 DWT)' } },
          { value: 'handysize', label: { tr: 'Handysize (10.000–35.000 DWT)', en: 'Handysize (10,000–35,000 DWT)' } },
          { value: 'supramax', label: { tr: 'Handymax / Supramax', en: 'Handymax / Supramax' } },
          { value: 'mpp', label: { tr: 'MPP / Heavy Lift', en: 'MPP / Heavy Lift' } },
        ],
      },
      {
        name: 'charterType',
        label: { tr: 'Charter tipi', en: 'Charter type' },
        type: 'select',
        span: 6,
        options: [
          { value: 'voyage', label: { tr: 'Voyage Charter', en: 'Voyage Charter' } },
          { value: 'time', label: { tr: 'Time Charter', en: 'Time Charter' } },
          { value: 'coa', label: { tr: 'Contract of Affreightment', en: 'Contract of Affreightment' } },
          { value: 'undecided', label: { tr: 'Belirsiz / tavsiye bekliyorum', en: 'Undecided / open to advice' } },
        ],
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
          tr: 'Tekrarlayan sevkiyat, bütçe beklentisi, önceki fixture bilgisi vb.',
          en: 'Repeat business, budget expectation, previous fixture details, etc.',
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
      {
        name: 'country',
        label: { tr: 'Ülke', en: 'Country' },
        type: 'text',
        span: 6,
      },
    ],
  },
]

/* -------------------------------------------------------------------------
   B. MARINE ASSISTANCE REQUEST  (Rapor 10.B)
   ------------------------------------------------------------------------- */
export const assistanceForm: FieldGroup[] = [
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
          { value: 'harbour-towage', label: { tr: 'Liman yedekleme', en: 'Harbour towage' } },
          { value: 'sea-towage', label: { tr: 'Açık deniz yedekleme', en: 'Sea towage' } },
          { value: 'escort', label: { tr: 'Refakat (escort)', en: 'Escort towage' } },
          { value: 'standby', label: { tr: 'Standby / hazır bekleme', en: 'Standby' } },
          { value: 'assistance', label: { tr: 'Deniz desteği / acil müdahale', en: 'Marine assistance / emergency' } },
          { value: 'salvage', label: { tr: 'Kurtarma', en: 'Salvage' } },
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
