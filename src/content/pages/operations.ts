import type { PageContent } from '../blocks'

export const operationsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Seferler', en: 'Passages' },
    title: {
      tr: 'Yaptığımız işin kaydı burada tutulur',
      en: 'This is where the record of our work is kept',
    },
    lead: {
      tr: 'Bu sayfa referans listesi değil, sefer kaydıdır. Her giriş gerçek bir transfere, bakım işine veya sezon çalışmasına aittir; ne yapıldığı ve hangi kararın neden alındığı kısaca anlatılır.',
      en: 'This page is not a reference list but a record of passages. Each entry belongs to a real delivery, maintenance job or season, with a short note on what was done and why.',
    },
    image: 'yacht-open-sea',
  },
  cta: 'quote',
  blocks: [
    {
      type: 'callout',
      title: { tr: 'Bu bölüm henüz doldurulmadı', en: 'This section is not yet populated' },
      body: {
        tr: 'İlk sefer kayıtları tamamlandıkça buraya eklenecek. Gerçek fotoğraf ve gerçek sefer olmadan bu sayfaya içerik konulmayacak — uydurma referans yazmıyoruz.',
        en: 'The first records will be added here as passages are completed. Nothing goes on this page without a real photograph and a real passage behind it; we do not invent references.',
      },
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Kayıt biçimi', en: 'Record format' },
      title: { tr: 'Her kayıtta ne yer alacak', en: 'What each entry will carry' },
      columns: 2,
      items: [
        {
          code: '01',
          title: { tr: 'Tekne ve güzergâh', en: 'Boat and route' },
          body: {
            tr: 'Tekne tipi ve boyu, çıkış ve varış limanı, mesafe ve sefer süresi.',
            en: 'Vessel type and length, departure and arrival port, distance and passage time.',
          },
        },
        {
          code: '02',
          title: { tr: 'Koşullar', en: 'Conditions' },
          body: {
            tr: 'Mevsim, hava penceresi, karşılaşılan rüzgâr ve deniz durumu.',
            en: 'Season, weather window, the wind and sea actually met.',
          },
        },
        {
          code: '03',
          title: { tr: 'Zorlayan unsur', en: 'What made it hard' },
          body: {
            tr: 'Teknik kısıt, süre baskısı, marina uygunluğu veya beklenmeyen arıza.',
            en: 'A technical limitation, time pressure, berth availability or an unexpected fault.',
          },
        },
        {
          code: '04',
          title: { tr: 'Sonuç', en: 'Outcome' },
          body: {
            tr: 'Nasıl çözüldüğü, teslimde ne durumda olduğu ve sahibine ne raporlandığı.',
            en: 'How it was resolved, her condition at handover and what was reported to the owner.',
          },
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
          image: 'yacht-underway',
          caption: {
            tr: 'Transfer seferi — seyir halinde, günlük pozisyon raporu',
            en: 'Delivery passage — under way, daily position report',
          },
        },
        {
          image: 'gulets-anchor',
          caption: {
            tr: 'Demir yeri — hava penceresi beklenirken',
            en: 'At anchor — waiting out a weather window',
          },
        },
        {
          image: 'engine-room-work',
          caption: {
            tr: 'Bakım işi — makine dairesinde fotoğraflı kayıt',
            en: 'Maintenance job — photographed record in the engine room',
          },
        },
      ],
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['company', 'delivery', 'contact'],
    },
  ],
}
