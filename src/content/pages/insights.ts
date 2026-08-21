import type { PageContent } from '../blocks'

export const insightsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Bilgi merkezi', en: 'Insights' },
    title: {
      tr: 'Tekne sahibinin işine yarayan notlar',
      en: 'Notes that are of use to an owner',
    },
    lead: {
      tr: 'Bu bölüm pazarlama metni için değil; hava penceresi, makine bakımı, sigorta ve belge konularında işe yarar notlar içindir. Yeni içerikler kendi saha deneyimimizden çıkarılarak eklenir.',
      en: 'This section is not marketing copy. It holds working notes on weather windows, engine care, insurance and certification — added as they come out of our own experience.',
    },
    image: 'hero-insights',
  },
  cta: 'quote',
  blocks: [
    {
      type: 'grid',
      eyebrow: { tr: 'Hazırlanan konular', en: 'Topics in preparation' },
      title: { tr: 'Yakında buraya eklenecekler', en: 'Coming to this page' },
      columns: 3,
      items: [
        {
          code: 'WX',
          title: { tr: 'Ege’de hava penceresi seçimi', en: 'Choosing a weather window in the Aegean' },
          body: {
            tr: 'Öğleden sonra kuvvetlenen rüzgâr, sığınma limanları ve kalkış saatinin sefere etkisi.',
            en: 'The afternoon build, ports of refuge and how departure time shapes the passage.',
          },
        },
        {
          code: 'INS',
          title: { tr: 'Poliçeniz transferi kapsıyor mu?', en: 'Does your policy cover a delivery?' },
          body: {
            tr: 'Kaptan yeterliliği, mürettebat sayısı, mevsim ve mesafe sınırı maddelerinin okunması.',
            en: 'Reading the clauses on skipper qualification, crew numbers, season and distance limits.',
          },
        },
        {
          code: 'SRV',
          title: { tr: 'Makine bakım aralıkları', en: 'Engine service intervals' },
          body: {
            tr: 'Çalışma saati mi takvim mi? Üretici aralıklarının deniz kullanımında nasıl okunacağı.',
            en: 'Running hours or calendar? How to read manufacturer intervals in marine use.',
          },
        },
        {
          code: 'CRW',
          title: { tr: 'Yeterlik belgeleri ne anlama gelir', en: 'What the certificates actually mean' },
          body: {
            tr: 'Amatör ve profesyonel yeterlikler, tekne boyu ve bölge sınırlamaları.',
            en: 'Amateur and professional tickets, and the limits they carry on length and area.',
          },
        },
        {
          code: 'FUEL',
          title: { tr: 'Transferde yakıt planlaması', en: 'Fuel planning on a delivery' },
          body: {
            tr: 'Tüketim hesabı, ikmal noktaları ve emniyet payının belirlenmesi.',
            en: 'Consumption calculation, fuelling stops and setting the reserve.',
          },
        },
        {
          code: 'BRT',
          title: { tr: 'Marina bağlama yeri ayarlamak', en: 'Securing a berth' },
          body: {
            tr: 'Sezon içinde yer bulma, kiriş/boy kısıtları ve varış öncesi teyit.',
            en: 'Finding space in season, beam and length limits, and confirming before arrival.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Sorunuz varsa yazın', en: 'If you have a question, write' },
      body: {
        tr: 'Bir hava penceresi, bir bakım kalemi ya da poliçe maddesi hakkında hızlı bir görüş gerekiyorsa yazın. Ticari bir talep olmasa da cevap veririz.',
        en: 'If you need a quick read on a weather window, a maintenance item or a policy clause, write to us. We will answer even where there is no commercial enquiry behind it.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['maintenance', 'delivery', 'crew'],
    },
  ],
}
