import type { PageContent } from '../blocks'

export const operationsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Operasyonlar', en: 'Operations' },
    title: {
      tr: 'Anlattığımız işin arkasında saha kaydı var',
      en: 'There is a field record behind the work we describe',
    },
    lead: {
      tr: 'Bu sayfa referans listesi değil, operasyon kaydıdır. Her giriş gerçek bir sefere, yedeklemeye veya proje sevkiyatına aittir; ne yapıldığı ve hangi kararın neden alındığı kısaca anlatılır.',
      en: 'This page is not a reference list but an operational record. Each entry belongs to a real voyage, tow or project shipment, with a short note on what was done and why.',
    },
    image: 'quay-aerial',
  },
  cta: 'charter',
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
          title: { tr: 'Yük ve miktar', en: 'Cargo and quantity' },
          body: { tr: 'Yük tipi, ambalaj biçimi ve taşınan miktar.', en: 'Cargo type, packing and quantity carried.' },
        },
        {
          code: '03',
          title: { tr: 'Gemi tipi', en: 'Vessel type' },
          body: { tr: 'Segment ve tonaj; kreynli/kreynsiz ayrımı.', en: 'Segment and tonnage; geared or gearless.' },
        },
        {
          code: '04',
          title: { tr: 'Zorluk', en: 'The difficulty' },
          body: { tr: 'Operasyonu zorlaştıran unsur: draft, hava, gabari, süre baskısı.', en: 'What made it hard: draft, weather, clearance, time pressure.' },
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
          image: 'bulk-carrier-silos',
          caption: {
            tr: 'Dökme yük seferi — yükleme limanı ve terminal koordinasyonu',
            en: 'Dry bulk voyage — load port and terminal coordination',
          },
        },
        {
          image: 'vessel-with-tug',
          caption: {
            tr: 'Refakatli geçiş — römorkör pozisyonu ve iletişim planı',
            en: 'Escorted transit — tug positioning and communication plan',
          },
        },
        {
          image: 'project-blades-sea',
          caption: {
            tr: 'Proje sevkiyatı — gabari dışı yükün deniz bacağı',
            en: 'Project shipment — the sea leg of an out-of-gauge cargo',
          },
        },
      ],
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['company', 'cargoes', 'operatingAreas'],
    },
  ],
}
