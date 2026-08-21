import type { PageContent } from '../blocks'

export const maintenancePage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 03', en: 'Service 03' },
    title: {
      tr: 'Periyodik bakımı geçilen makine, revizyonla geri gelir',
      en: 'An engine that misses its service comes back as an overhaul',
    },
    lead: {
      tr: 'Periyodik bakım, motor revizyonu, makine ekspertizi ve yedek parça tedariği. Makine bakım ve revizyon işlerinde işçilik garantimiz altı aydır.',
      en: 'Scheduled servicing, engine overhaul, machinery survey and spare parts supply. Workmanship on engine servicing and overhaul carries a six-month warranty.',
    },
    image: 'hero-maintenance',
    meta: [
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Makine · Elektrik · Tesisat', en: 'Engine · Electrics · Plumbing' } },
      { term: { tr: 'İşçilik garantisi', en: 'Workmanship warranty' }, value: { tr: '6 ay', en: '6 months' } },
      { term: { tr: 'Çıktı', en: 'Output' }, value: { tr: 'Fotoğraflı iş raporu', en: 'Photo-documented report' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: { tr: 'Tekne sahibi orada olmadığında da aynı iş yapılır', en: 'The same work gets done when the owner is not there' },
      body: {
        tr: [
          'Makine bakımında en sık yaşanan sorun, yapılmayan işin yapılmış gibi görünmesidir. Tekne suda durur, dışarıdan bir şey belli olmaz; fark sezonun ortasında, en kötü anda ortaya çıkar.',
          'Bu yüzden yaptığımız her işi fotoğrafla kayda alıyoruz: sökülen parça, değiştirilen filtre, temizlenen deniz suyu devresi, ölçülen kompresyon değeri. Rapor, sizin orada olup olmamanızdan bağımsız olarak aynı bilgiyi veriyor.',
          'Periyodik bakım takvimi makine markası, çalışma saati ve kullanım yoğunluğuna göre çıkarılır. Üretici servis aralıkları esas alınır; hiçbir iş "genel bakım yapıldı" satırıyla geçiştirilmez.',
        ],
        en: [
          'The commonest problem in engine maintenance is work that was never done looking as though it was. The boat sits in the water, nothing shows from outside, and the difference surfaces mid-season at the worst possible moment.',
          'So every job we carry out is photographed: the part removed, the filter changed, the raw-water circuit cleaned, the compression figure measured. The report tells you the same thing whether or not you were there.',
          'The service schedule is drawn up around engine make, running hours and how hard she is used. Manufacturer intervals are the reference; nothing is waved through with a line saying "general service carried out".',
        ],
      },
      photo: 'story-engine',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Kapsam', en: 'Scope' },
      title: { tr: 'Yürüttüğümüz işler', en: 'The work we carry out' },
      columns: 3,
      tone: 'navy',
      items: [
        {
          code: 'PER',
          title: { tr: 'Periyodik bakım', en: 'Scheduled servicing' },
          body: {
            tr: 'Üretici aralıklarına göre yağ ve filtre değişimi, deniz suyu devresi, empeller, kayış ve hortum kontrolü, egzoz hattı.',
            en: 'Oil and filter changes to manufacturer intervals, raw-water circuit, impellers, belts and hoses, exhaust line.',
          },
        },
        {
          code: 'OVH',
          title: { tr: 'Motor revizyonu', en: 'Engine overhaul' },
          body: {
            tr: 'Üst revizyon ve tam revizyon; sökme, ölçüm, parça yenileme ve montaj. İş öncesinde kapsam ve maliyet yazılı olarak belirlenir.',
            en: 'Top-end and full overhaul: strip-down, measurement, renewal of components and rebuild. Scope and cost are agreed in writing beforehand.',
          },
        },
        {
          code: 'EXP',
          title: { tr: 'Makine ekspertizi', en: 'Machinery survey' },
          body: {
            tr: 'Satın alma öncesi veya mevcut durum tespiti; kompresyon ölçümü, yağ analizi, çalışma saati ve genel durum raporu.',
            en: 'Pre-purchase or current-condition assessment: compression readings, oil analysis, running hours and a general condition report.',
          },
        },
        {
          code: 'SPR',
          title: { tr: 'Yedek parça tedariği', en: 'Spare parts supply' },
          body: {
            tr: 'Orijinal ve muadil parça temini; parça numarası, teslim süresi ve fiyat önceden bildirilir.',
            en: 'Genuine and equivalent parts sourced, with part number, lead time and price given in advance.',
          },
        },
        {
          code: 'ELE',
          title: { tr: 'Elektrik sistemleri', en: 'Electrical systems' },
          body: {
            tr: 'Akü grubu, şarj sistemi, jeneratör, aydınlatma, seyir cihazları ve şebeke bağlantısı.',
            en: 'Battery bank, charging system, generator, lighting, navigation electronics and shore power.',
          },
        },
        {
          code: 'PLB',
          title: { tr: 'Tesisat', en: 'Plumbing' },
          body: {
            tr: 'Temiz ve pis su devresi, sintine pompaları, klima soğutma hattı, sızıntı takibi.',
            en: 'Fresh and grey water systems, bilge pumps, air-conditioning cooling line, leak tracing.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'İşçilik garantisi: 6 ay', en: 'Workmanship warranty: six months' },
      body: {
        tr: 'Makine bakım ve revizyon işlerimizde işçilik garantisi altı aydır. Garanti, tarafımızca yapılan işçiliği kapsar; yedek parçalar kendi üretici garantilerine tabidir. Garanti kapsamı ve süresi teklifte yazılı olarak belirtilir.',
        en: 'Our workmanship on engine servicing and overhaul carries a six-month warranty. It covers the labour we perform; spare parts remain subject to their own manufacturer warranty. Scope and duration are stated in writing on the quotation.',
      },
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Süreç', en: 'Process' },
      title: { tr: 'Bir bakım işi nasıl yürür', en: 'How a job runs' },
      tone: 'muted',
      items: [
        {
          title: { tr: 'Durum tespiti', en: 'Condition assessment' },
          body: {
            tr: 'Makine ve sistemler yerinde incelenir; yapılması gerekenler öncelik sırasıyla ve fotoğraflarla listelenir.',
            en: 'Machinery and systems are inspected on site and the work needed is listed in priority order, with photographs.',
          },
        },
        {
          title: { tr: 'Teklif ve onay', en: 'Quotation and approval' },
          body: {
            tr: 'Kalem kalem teklif verilir; işçilik ve parça ayrı gösterilir. Onaylamadığınız hiçbir iş yapılmaz.',
            en: 'A line-by-line quotation is given, with labour and parts shown separately. Nothing is done without your approval.',
          },
        },
        {
          title: { tr: 'Parça temini', en: 'Parts sourcing' },
          body: {
            tr: 'Parça numarası, teslim süresi ve fiyat teyit edilir; iş, parça sahaya ulaştıktan sonra başlar.',
            en: 'Part number, lead time and price are confirmed; work starts once the parts are on site.',
          },
        },
        {
          title: { tr: 'Uygulama', en: 'Execution' },
          body: {
            tr: 'İş yapılır, her adım fotoğraflanır; sökülen parçalar talep hâlinde saklanır.',
            en: 'The work is carried out and each step photographed; removed parts are kept on request.',
          },
        },
        {
          title: { tr: 'Rapor ve takvim', en: 'Report and schedule' },
          body: {
            tr: 'Fotoğraflı iş raporu ve garanti bilgisi iletilir; bir sonraki periyodik bakımın çalışma saati takvime yazılır.',
            en: 'A photo-documented report and the warranty terms are issued, and the running hours for the next service are put in the calendar.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Kapsamımızın sınırı', en: 'Where our scope ends' },
      body: {
        tr: 'Makine bakımı, revizyon, ekspertiz, yedek parça, elektrik ve tesisat işleri yapıyoruz. Gövde onarımı, boya ve kaplama işleri ile büyük tadilat kapsamımız dışındadır; bu işlerde uygun tersaneye yönlendirir, isterseniz süreci sizin adınıza takip ederiz.',
        en: 'We carry out engine servicing, overhaul, survey, parts supply, electrical and plumbing work. Hull repair, paint and coating work and major refit fall outside our scope; we refer you to a suitable yard and, if you wish, follow the job on your behalf.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['delivery', 'crew', 'insights'],
    },
  ],
}
