import type { PageContent } from '../blocks'

export const companyPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Kurumsal', en: 'Company' },
    title: {
      tr: 'Denizcilik işi, sözünüzün ne kadar dayandığıyla ölçülür',
      en: 'Shipping is measured by how well your word holds',
    },
    lead: {
      tr: 'Chartering, brokerlik, proje yükü ve deniz destek hizmetlerini tek operasyon disipliniyle yürüten bir denizcilik firmasıyız. İşimizin özü, bir tarafın taahhüdünü diğer tarafın güvenle planlayabilmesini sağlamaktır.',
      en: 'We are a maritime company running chartering, brokerage, project cargo and marine support under one operating discipline. At the core of the work is making one party’s commitment something the other can plan around.',
    },
    image: 'terminal-aerial',
  },
  cta: 'charter',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Kim olduğumuz', en: 'Who we are' },
      title: { tr: 'Türkiye merkezli, uluslararası çalışan bir operasyon ekibi', en: 'A Türkiye-based operations team working internationally' },
      body: {
        tr: [
          // TODO: Sirket gecmisi netlestiginde bu paragraf gercek bilgilerle degistirilmeli.
          'Türk limanlarında yerleşik, Karadeniz ve Akdeniz havzasında aktif, küresel pazarlarda muhabir ağı üzerinden çalışan bir denizcilik firmasıyız. Ekibimiz chartering masası, operasyon ve saha koordinasyonu olmak üzere üç ana fonksiyondan oluşur.',
          'Aynı anda hem yük sahibinin hem armatörün diliyle konuşabilmek, bu işte teknik bir gerekliliktir. Bir tarafa verilen sözün diğer tarafta karşılığı olup olmadığını bilmeden kurulan bağlantı, sefer ortasında sorun üretir.',
          'Bu nedenle çalışma biçimimiz basittir: baştan gerçekçi konuş, yazılı kayıt tut, sorun büyümeden haber ver.',
        ],
        en: [
          'We are a maritime company established in Turkish ports, active across the Black Sea and Mediterranean basins, and connected to global markets through correspondent partners. The team is built around three functions: the chartering desk, operations and field coordination.',
          'Being able to speak the language of both the cargo interest and the shipowner is a technical requirement in this business. A connection made without knowing whether a promise given to one side is deliverable on the other produces problems mid-voyage.',
          'So our way of working is simple: be realistic from the start, keep everything on the record, and raise a problem before it grows.',
        ],
      },
      photo: 'turkish-port',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Çalışma ilkelerimiz', en: 'How we work' },
      title: { tr: 'Dört ilke, her dosyada aynı', en: 'Four principles, applied to every file' },
      columns: 2,
      tone: 'muted',
      items: [
        {
          code: '01',
          title: { tr: 'Gerçekçi taahhüt', en: 'Realistic commitment' },
          body: {
            tr: 'Tutulamayacak bir tarih ya da seviye vermeyiz. İşi almak için verilen iyimser söz, sonradan iki tarafı da zarara sokar.',
            en: 'We do not give a date or a level we cannot hold. An optimistic promise made to win the job costs both sides later.',
          },
        },
        {
          code: '02',
          title: { tr: 'Yazılı kayıt', en: 'Everything on the record' },
          body: {
            tr: 'Mutabakatlar recap ve yazışmayla kayıt altına alınır. Sözlü anlaşma, ihtilaf anında kimseyi korumaz.',
            en: 'Agreements are captured in recaps and correspondence. A verbal understanding protects nobody when a dispute arises.',
          },
        },
        {
          code: '03',
          title: { tr: 'Erken uyarı', en: 'Early warning' },
          body: {
            tr: 'Gecikme, hasar veya sapma ihtimali belirdiğinde beklemeyiz. Kötü haber, geç geldiğinde daha pahalıdır.',
            en: 'When a delay, damage or deviation becomes likely, we do not wait. Bad news gets more expensive the later it arrives.',
          },
        },
        {
          code: '04',
          title: { tr: 'Tek sorumlu', en: 'A named owner' },
          body: {
            tr: 'Her dosyanın adı belli bir sorumlusu vardır. Muhatap değişikliğinde bilgi kaybı yaşanmaz.',
            en: 'Every file has a named owner, so information is not lost when the point of contact changes.',
          },
        },
      ],
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Yetkinlik alanları', en: 'Capabilities' },
      title: { tr: 'Hangi işi hangi disiplinle yürütüyoruz', en: 'The discipline behind each service line' },
      items: [
        {
          term: { tr: 'Chartering masası', en: 'Chartering desk' },
          value: {
            tr: 'Piyasa takibi, tonaj araştırması, teklif/pazarlık yönetimi ve recap hazırlığı.',
            en: 'Market tracking, tonnage search, offer and negotiation management, recap preparation.',
          },
        },
        {
          term: { tr: 'Operasyon', en: 'Operations' },
          value: {
            tr: 'Yükleme/tahliye takibi, acente koordinasyonu, evrak akışı, laytime hesabı ve raporlama.',
            en: 'Load and discharge follow-up, agency coordination, documentation, laytime calculation and reporting.',
          },
        },
        {
          term: { tr: 'Proje ve ağır yük', en: 'Project and heavy lift' },
          value: {
            tr: 'Yük etüdü, yöntem seçimi, sabitleme planı ve çok bacaklı sevkiyat koordinasyonu.',
            en: 'Cargo survey, method selection, securing plan and multi-leg shipment coordination.',
          },
        },
        {
          term: { tr: 'Deniz destek koordinasyonu', en: 'Marine support coordination' },
          value: {
            tr: 'Römorkör tedariki, saha koordinasyonu, liman otoritesi ve acente iletişimi, 7/24 nöbet.',
            en: 'Tug sourcing, on-scene coordination, port authority and agency liaison, 24/7 duty cover.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Rolümüz konusunda şeffaflık', en: 'Transparency about our role' },
      body: {
        tr: 'Hangi işte aracı, hangi işte operasyon koordinatörü olarak hareket ettiğimizi baştan yazılı olarak belirtiriz. Sahip olmadığımız bir filoyu ya da üstlenmediğimiz bir sıfatı ima etmeyiz.',
        en: 'We state in writing, at the outset, where we act as intermediary and where as operational coordinator. We do not imply a fleet we do not own or a capacity we have not assumed.',
      },
    },
    {
      type: 'photoband',
      image: 'turkish-terminal',
      height: 'short',
      caption: {
        tr: 'Türk limanlarında yerleşik ağ — acente, römorkör ve terminal ilişkileri kuruludur.',
        en: 'An established network in Turkish ports — agency, tug and terminal relationships are in place.',
      },
    },
    {
      type: 'related',
      title: { tr: 'Devamı', en: 'Continue' },
      keys: ['operations', 'operatingAreas', 'contact'],
    },
  ],
}
