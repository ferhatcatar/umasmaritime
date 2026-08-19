import type { PageContent } from '../blocks'
import { cargoes } from '../taxonomy'

export const cargoesPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Yükler', en: 'Cargoes' },
    title: {
      tr: 'Yükü tanımadan gemi bulmak, sorunu ertelemektir',
      en: 'Finding a ship without knowing the cargo only defers the problem',
    },
    lead: {
      tr: 'Her yük tipinin kendi stowage faktörü, elleçleme yöntemi, ambar hazırlığı ve mevzuat gerekliliği vardır. Doğru tonaj seçimi bu ayrıntılarla başlar.',
      en: 'Every cargo brings its own stowage factor, handling method, hold preparation and regulatory requirement. Choosing the right tonnage starts with those details.',
    },
    meta: [
      { term: { tr: 'Ana gruplar', en: 'Main groups' }, value: { tr: 'Dry bulk · Breakbulk · Project', en: 'Dry bulk · Breakbulk · Project' } },
      { term: { tr: 'Mevzuat', en: 'Regulation' }, value: { tr: 'IMSBC · IMDG (uygulanabilirse)', en: 'IMSBC · IMDG where applicable' } },
    ],
    image: 'steel-coils-store',
  },
  cta: 'charter',
  blocks: [
    {
      type: 'grid',
      eyebrow: { tr: 'Yük tipleri', en: 'Cargo types' },
      title: { tr: 'Düzenli olarak çalıştığımız yükler', en: 'Cargoes we handle regularly' },
      lead: {
        tr: 'Aşağıdaki her başlık, tonaj seçimini ve operasyon planını doğrudan etkileyen kendi teknik gerekliliklerini taşır.',
        en: 'Each heading below carries technical requirements that feed straight into tonnage selection and the operational plan.',
      },
      columns: 3,
      items: cargoes.map((c, i) => ({
        code: String(i + 1).padStart(2, '0'),
        title: c.title,
        body: c.note,
      })),
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Teknik kavramlar', en: 'Technical concepts' },
      title: { tr: 'Yük seçimini belirleyen unsurlar', en: 'What governs the cargo–vessel fit' },
      tone: 'muted',
      items: [
        {
          term: { tr: 'Stowage faktörü', en: 'Stowage factor' },
          value: {
            tr: 'Yükün birim ağırlık başına kapladığı hacim. Hafif ve hacimli yüklerde gemi ambar kapasitesi, ağır yüklerde deadweight sınırlayıcıdır.',
            en: 'The volume a cargo occupies per unit of weight. For light, bulky cargoes hold capacity is the constraint; for heavy cargoes it is deadweight.',
          },
        },
        {
          term: { tr: 'Kreynli / kreynsiz', en: 'Geared / gearless' },
          value: {
            tr: 'Liman altyapısı yetersizse gemi vinci zorunludur. Kreynli tonaj genellikle daha pahalıdır ancak liman beklemesini azaltır.',
            en: 'Where port infrastructure is limited, ship gear is essential. Geared tonnage usually costs more but reduces waiting in port.',
          },
        },
        {
          term: { tr: 'Ambar hazırlığı', en: 'Hold preparation' },
          value: {
            tr: 'Hububat ve gübre gibi yüklerde önceki yük kalıntısı, koku ve nem kabul edilmez; sörvey ile onaylanır.',
            en: 'For cargoes such as grain and fertilizer, residues, odour and moisture are unacceptable; readiness is confirmed by survey.',
          },
        },
        {
          term: { tr: 'IMSBC yükümlülükleri', en: 'IMSBC obligations' },
          value: {
            tr: 'Dökme katı yüklerde grup sınıflandırması, TML ve nem beyanı; yükleme öncesinde belgelenmelidir.',
            en: 'For solid bulk cargoes: group classification, TML and moisture declaration, documented before loading.',
          },
        },
        {
          term: { tr: 'Bağlama ve sabitleme', en: 'Lashing and securing' },
          value: {
            tr: 'Çelik, makine ve proje yüklerinde sabitleme hesabı; gerektiğinde sörveyör onayı alınır.',
            en: 'For steel, machinery and project cargo, a securing calculation is prepared and, where required, approved by a surveyor.',
          },
        },
        {
          term: { tr: 'Draft ve liman kısıtı', en: 'Draft and port restrictions' },
          value: {
            tr: 'Yükleme miktarı çoğu zaman gemi kapasitesiyle değil, limanın izin verdiği draft ile belirlenir.',
            en: 'The quantity loaded is often set not by the vessel’s capacity but by the draft the port allows.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Listede olmayan bir yük mü var?', en: 'Cargo not on the list?' },
      body: {
        tr: 'Bu liste düzenli çalıştığımız yükleri gösterir, sınır çizmez. Yükünüzün tipini, miktarını ve ambalajını iletin; uygun tonaj ve yöntem üzerine birlikte çalışalım.',
        en: 'The list shows what we handle regularly; it is not a boundary. Send the type, quantity and packing of your cargo and we will work through the tonnage and method with you.',
      },
    },
    {
      type: 'photogrid',
      eyebrow: { tr: 'Sahadan', en: 'From the field' },
      title: {
        tr: 'Yükün kendisi, planın yarısıdır',
        en: 'The cargo itself is half the plan',
      },
      items: [
        {
          image: 'steel-coils-detail',
          caption: {
            tr: 'Çelik rulo — bağlama hesabı ve istif düzeni kritik',
            en: 'Steel coils — securing calculation and stow pattern are critical',
          },
        },
        {
          image: 'grain-hold-top',
          caption: {
            tr: 'Hububat — ambar temizliği ve nem kontrolü şart',
            en: 'Grain — hold cleanliness and moisture control are essential',
          },
        },
        {
          image: 'breakbulk-lift',
          caption: {
            tr: 'Parça yük — elleçleme hızı liman beklemesini belirler',
            en: 'Breakbulk — handling rate decides the time in port',
          },
        },
        {
          image: 'project-cargo-hold',
          caption: {
            tr: 'Proje yükü — ambar geometrisi gemi seçimini belirler',
            en: 'Project cargo — hold geometry drives vessel selection',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['chartering', 'projectCargo', 'operatingAreas'],
    },
  ],
}
