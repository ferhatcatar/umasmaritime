import type { PageContent } from '../blocks'

export const insightsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Bilgi merkezi', en: 'Insights' },
    title: {
      tr: 'Operasyonun gerçekte nasıl yürüdüğüne dair notlar',
      en: 'Notes on how the operation actually runs',
    },
    lead: {
      tr: 'Bu bölüm pazarlama metni için değil; bollard pull hesabı, tow survey, refakat planlaması ve personel mevzuatı hakkında işe yarar notlar içindir. Yeni içerikler operasyon deneyimimizden çıkarılarak eklenir.',
      en: 'This section is not marketing copy. It holds working notes on bollard pull calculation, tow survey, escort planning and crewing regulation — added as they come out of our own operational experience.',
    },
    image: 'sea-dusk',
  },
  cta: 'quote',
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
          code: 'BPT',
          title: { tr: 'Bollard pull hesabı', en: 'Bollard pull calculation' },
          body: {
            tr: 'Gemi boyutu, yanal yüzey alanı, hava ve akıntıya göre gereken çekme gücünün belirlenmesi.',
            en: 'Determining required pull from vessel size, windage, weather and current.',
          },
        },
        {
          code: 'TSV',
          title: { tr: 'Tow survey neyi kontrol eder', en: 'What a tow survey checks' },
          body: {
            tr: 'Bağlantı noktaları, halat donanımı, denize elverişlilik ve yedek ekipman listesi.',
            en: 'Connection points, towline arrangement, seaworthiness and the spare gear list.',
          },
        },
        {
          code: 'ESC',
          title: { tr: 'Refakat kararı ne zaman verilir', en: 'When an escort is justified' },
          body: {
            tr: 'Geçiş tipi, gemi boyutu, yük riski ve hava koşulunun karar üzerindeki etkisi.',
            en: 'How transit type, vessel size, cargo risk and weather feed the decision.',
          },
        },
        {
          code: 'WX',
          title: { tr: 'Hava penceresi seçimi', en: 'Choosing a weather window' },
          body: {
            tr: 'Uzun mesafe çekmede rüzgâr, dalga ve görüş sınırlarının sefer başlangıcına etkisi.',
            en: 'How wind, sea state and visibility limits set the departure decision on long tows.',
          },
        },
        {
          code: 'TRL',
          title: { tr: 'Deneme seferi hazırlığı', en: 'Preparing a sea trial' },
          body: {
            tr: 'Saha seçimi, ölçüm ekipmanı, katılımcılar ve raporlanacak kalemler.',
            en: 'Area selection, measurement equipment, attendees and the items to be reported.',
          },
        },
        {
          code: 'CRW',
          title: { tr: 'STCW ve belge takibi', en: 'STCW and certificate tracking' },
          body: {
            tr: 'Yeterlik belgeleri, sağlık raporu ve bayrak devleti onaylarının geçerlilik yönetimi.',
            en: 'Managing validity of competency certificates, medicals and flag state endorsements.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Bir konuda görüş mü gerekiyor?', en: 'Need a view on something specific?' },
      body: {
        tr: 'Bir hesap, bir geçiş kısıtı ya da bir belge sorusu için hızlı değerlendirme gerekiyorsa yazın. Ticari bir talep olmasa da sorunuza cevap veririz.',
        en: 'If you need a quick read on a calculation, a transit restriction or a certification question, write to us. We will answer even where there is no commercial enquiry behind it.',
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
      keys: ['escortTowage', 'towage', 'trials'],
    },
  ],
}
