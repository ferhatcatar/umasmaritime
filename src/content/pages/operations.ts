import type { PageContent } from '../blocks'

export const operationsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Operasyonlar', en: 'Operations' },
    title: {
      tr: 'Anlattığımız işin arkasında saha kaydı var',
      en: 'There is a field record behind the work we describe',
    },
    lead: {
      tr: 'Bu sayfa referans listesi değil, operasyon kaydıdır. Her giriş gerçek bir refakat geçişine, çekme seferine veya deneme testine aittir; ne yapıldığı ve hangi kararın neden alındığı kısaca anlatılır.',
      en: 'This page is not a reference list but an operational record. Each entry belongs to a real escort transit, tow voyage or trial, with a short note on what was done and why.',
    },
    image: 'quay-aerial',
  },
  cta: 'quote',
  blocks: [
    {
      type: 'callout',
      title: { tr: 'Bu bölüm gerçek arşivle doldurulacaktır', en: 'This section will be filled with the real archive' },
      body: {
        // TODO: Gercek operasyon fotograflari ve vaka anlatimlari eklendiginde bu uyari kaldirilmali.
        tr: 'Aşağıdaki yapı, şirketin kendi operasyon fotoğrafları ve vaka anlatımları için hazırlanmıştır. Stok görsel kullanılmayacaktır; her kayıt tarih, bölge, yük ve gemi tipi bilgisiyle birlikte yayınlanacaktır.',
        en: 'The structure below is prepared for the company’s own operational photographs and case notes. No stock imagery will be used; each record will be published with date, region, cargo and vessel type.',
      },
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Kayıt yapısı', en: 'Record structure' },
      title: { tr: 'Her operasyon kaydında yer alacak bilgiler', en: 'What each operational record will carry' },
      columns: 3,
      items: [
        {
          code: '01',
          title: { tr: 'Tarih ve bölge', en: 'Date and region' },
          body: { tr: 'Operasyonun yapıldığı dönem, yükleme ve tahliye limanları.', en: 'The period of the operation and the load and discharge ports.' },
        },
        {
          code: '02',
          title: { tr: 'Operasyon türü', en: 'Type of operation' },
          body: { tr: 'Refakat, çekme, deneme testi, standby veya acil müdahale.', en: 'Escort, tow, trial, standby or emergency response.' },
        },
        {
          code: '03',
          title: { tr: 'Gemi ve römorkör', en: 'Vessel and tug' },
          body: { tr: 'Çekilen veya refakat edilen ünite ile kullanılan çekme gücü.', en: 'The unit towed or escorted, and the bollard pull deployed.' },
        },
        {
          code: '04',
          title: { tr: 'Zorluk', en: 'The difficulty' },
          body: { tr: 'Operasyonu zorlaştıran unsur: akıntı, hava, trafik, süre baskısı.', en: 'What made it hard: current, weather, traffic, time pressure.' },
        },
        {
          code: '05',
          title: { tr: 'Karar', en: 'The decision' },
          body: { tr: 'Alınan çözüm ve neden bu yolun seçildiği.', en: 'The solution adopted and why that route was chosen.' },
        },
        {
          code: '06',
          title: { tr: 'Sonuç', en: 'The outcome' },
          body: { tr: 'Sonuç ve varsa çıkarılan operasyonel ders.', en: 'The result, and the operational lesson where there was one.' },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'photogrid',
      eyebrow: { tr: 'Örnek kadrajlar', en: 'Sample frames' },
      title: {
        tr: 'Kayıtlar bu biçimde yayınlanacak',
        en: 'This is the form the records will take',
      },
      items: [
        {
          image: 'vessel-with-tug',
          caption: {
            tr: 'Refakatli geçiş — römorkör pozisyonu ve iletişim planı',
            en: 'Escorted transit — tug positioning and communication plan',
          },
        },
        {
          image: 'barge-tow',
          caption: {
            tr: 'Çekme seferi — halat donanımı ve hava penceresi planlaması',
            en: 'Tow voyage — towline rigging and weather window planning',
          },
        },
        {
          image: 'assistance-at-sea',
          caption: {
            tr: 'Acil müdahale — sahada durum değerlendirmesi ve bağlantı',
            en: 'Emergency response — on-scene assessment and connection',
          },
        },
      ],
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['company', 'marineServices', 'operatingAreas'],
    },
  ],
}
