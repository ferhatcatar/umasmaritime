import type { PageContent } from '../blocks'

export const insightsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Bilgi merkezi', en: 'Insights' },
    title: {
      tr: 'Sözleşmenin ve piyasanın nasıl çalıştığına dair notlar',
      en: 'Notes on how the contract and the market actually work',
    },
    lead: {
      tr: 'Bu bölüm pazarlama metni için değil; charter party maddeleri, laytime, yük mevzuatı ve piyasa dinamikleri hakkında işe yarar notlar içindir. Yeni içerikler operasyon deneyimimizden çıkarılarak eklenir.',
      en: 'This section is not marketing copy. It holds working notes on charter party clauses, laytime, cargo regulation and market dynamics — added as they come out of our own operational experience.',
    },
    image: 'sea-dusk',
  },
  cta: 'charter',
  blocks: [
    {
      type: 'grid',
      eyebrow: { tr: 'Konu başlıkları', en: 'Topics' },
      title: { tr: 'Hazırlanmakta olan içerikler', en: 'Content in preparation' },
      lead: {
        // TODO: Ilk yazilar yayinlandiginda bu blok gercek makale kartlariyla degistirilmeli.
        tr: 'Aşağıdaki başlıklar üzerinde çalışıyoruz. Belirli bir konuda hızlıca bilgi gerekiyorsa doğrudan sorabilirsiniz — cevap yazıdan önce gelir.',
        en: 'These are the topics we are working on. If you need an answer on one of them sooner, just ask — the answer will arrive before the article does.',
      },
      columns: 3,
      items: [
        {
          code: 'LAY',
          title: { tr: 'Laytime ve demuraj hesabı', en: 'Laytime and demurrage calculation' },
          body: {
            tr: 'NOR’un geçerli sayılma koşulları, SOF okuma, istisna maddeleri ve hesabın pratikte nerede tartışmaya düştüğü.',
            en: 'When a NOR is valid, how to read an SOF, exception clauses, and where the calculation actually gets disputed.',
          },
        },
        {
          code: 'CP',
          title: { tr: 'Charter party maddeleri', en: 'Charter party clauses' },
          body: {
            tr: 'GENCON ve NYPE üzerinden en sık müzakere edilen rider maddeleri ve bunların operasyondaki karşılığı.',
            en: 'The rider clauses most often negotiated on GENCON and NYPE, and what each one means in operation.',
          },
        },
        {
          code: 'IMS',
          title: { tr: 'IMSBC ve dökme yük güvenliği', en: 'IMSBC and bulk cargo safety' },
          body: {
            tr: 'TML, nem içeriği, kendiliğinden ısınma ve grup sınıflandırmasının yükleme kararına etkisi.',
            en: 'TML, moisture content, self-heating and how group classification affects the loading decision.',
          },
        },
        {
          code: 'MKT',
          title: { tr: 'Navlun piyasası okuma', en: 'Reading the freight market' },
          body: {
            tr: 'Endeks hareketleri, tonaj arzı ve mevsimsellik arasındaki ilişkinin küçük segmentlere yansıması.',
            en: 'How index movements, tonnage supply and seasonality translate into the smaller segments.',
          },
        },
        {
          code: 'PRJ',
          title: { tr: 'Proje yükünde ön etüt', en: 'Pre-study in project cargo' },
          body: {
            tr: 'Sipariş aşamasında yapılan sevkiyat etüdünün toplam maliyete etkisi ve etütte sorulması gereken sorular.',
            en: 'What a transport study at order stage does to total cost, and the questions it needs to ask.',
          },
        },
        {
          code: 'TOW',
          title: { tr: 'Yedekleme planlaması', en: 'Towage planning' },
          body: {
            tr: 'Bollard pull hesabı, hava penceresi seçimi ve tow survey sürecinin pratik adımları.',
            en: 'Bollard pull calculation, choosing a weather window and the practical steps of a tow survey.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Bir konuda görüş mü gerekiyor?', en: 'Need a view on something specific?' },
      body: {
        tr: 'Bir madde, bir hesap ya da bir liman kısıtı hakkında hızlı bir değerlendirme gerekiyorsa yazın. Ticari bir talep olmasa da sorunuza cevap veririz.',
        en: 'If you need a quick read on a clause, a calculation or a port restriction, write to us. We will answer even where there is no commercial enquiry behind it.',
      },
    },
    {
      type: 'photoband',
      image: 'sea-dusk',
      height: 'short',
      caption: {
        tr: 'Piyasa da hava gibidir: yönü değil, ne zaman döneceği tartışılır.',
        en: 'The market is like the weather: the argument is never about direction but about timing.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['chartering', 'shipbroking', 'cargoes'],
    },
  ],
}
