import type { PageContent } from '../blocks'
import { operatingAreas } from '../taxonomy'

export const operatingAreasPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Operasyon bölgeleri', en: 'Operating areas' },
    title: {
      tr: 'Bölge bilgisi, haritadaki mesafeden fazlasıdır',
      en: 'Regional knowledge is more than distance on a chart',
    },
    lead: {
      tr: 'Bir bölgede çalışmak; liman kısıtlarını, mevsimsel tonaj hareketini, acente ilişkilerini ve hava penceresini bilmek demektir. Aşağıdaki bölgeler fiilen faaliyet gösterdiğimiz alanlardır.',
      en: 'Working a region means knowing its port restrictions, seasonal tonnage movements, agency relationships and weather windows. The areas below are where we are actually active.',
    },
    meta: [
      { term: { tr: 'Merkez', en: 'Base' }, value: { tr: 'Türkiye', en: 'Türkiye' } },
      { term: { tr: 'Ana havzalar', en: 'Core basins' }, value: { tr: 'Karadeniz · Akdeniz', en: 'Black Sea · Mediterranean' } },
    ],
    image: 'turkish-terminal',
  },
  cta: 'charter',
  blocks: [
    ...operatingAreas.map((area) => ({
      type: 'grid' as const,
      eyebrow: area.title,
      title: area.title,
      lead: area.body,
      columns: 3 as const,
      tone: (area.key === 'blacksea' || area.key === 'global' ? 'muted' : 'light') as 'muted' | 'light',
      items: area.ports.map((port) => ({
        code: '—',
        title: { tr: port, en: port },
        body: {
          tr: 'Yükleme ve tahliye operasyonlarında çalıştığımız limanlardan biri.',
          en: 'One of the ports we work on load and discharge operations.',
        },
      })),
    })),
    {
      type: 'callout',
      title: { tr: 'Bu liste gerçek faaliyet kapsamını gösterir', en: 'This list reflects actual coverage' },
      body: {
        // TODO: Fiilen calisilmayan liman/bolge varsa taxonomy.ts icinden cikarilmali.
        tr: 'Kapsam listesi pazarlama amaçlı genişletilmez. Burada yazılı olmayan bir bölge için de talebinizi iletebilirsiniz; muhabir ağımız üzerinden değerlendirip yapabilirliği açıkça bildiririz.',
        en: 'The coverage list is not padded for marketing. You may still send a request for a region not shown here; we will assess it through our correspondent network and tell you plainly whether it is workable.',
      },
    },
    {
      type: 'photoband',
      image: 'terminal-aerial',
      height: 'short',
      caption: {
        tr: 'Yükleme terminali — bölge bilgisi, rıhtım uzunluğundan draft kısıtına kadar her ayrıntıyı kapsar.',
        en: 'A loading terminal — regional knowledge runs from berth length to draft restriction.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili sayfalar', en: 'Related pages' },
      keys: ['chartering', 'marineServices', 'cargoes'],
    },
  ],
}
