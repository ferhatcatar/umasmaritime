import type { PageContent } from '../blocks'

export const maintenancePage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 03', en: 'Service 03' },
    title: {
      tr: 'Sezon ortasında çıkan arıza, kışın yapılmayan bakımdır',
      en: 'A breakdown mid-season is maintenance that was skipped in winter',
    },
    lead: {
      tr: 'Rutin bakım-tutum, kışlama ve sezon açılışı hazırlıkları; makine, elektrik ve tesisat arızalarına müdahale. Yapılan iş fotoğrafla raporlanır.',
      en: 'Routine maintenance, winterisation and season-opening preparation, plus response to engine, electrical and plumbing faults. Every job is reported with photographs.',
    },
    image: 'yacht-hardstanding',
    meta: [
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Makine · Elektrik · Tesisat', en: 'Engine · Electrics · Plumbing' } },
      { term: { tr: 'Dönem', en: 'Season' }, value: { tr: 'Kışlama · Sezon açılışı', en: 'Winterisation · Fit-out' } },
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
          'Yat bakımında en sık yaşanan sorun, yapılmayan işin yapılmış gibi görünmesidir. Tekne suda durur, dışarıdan bir şey belli olmaz; fark sezonun ortasında, en kötü anda ortaya çıkar.',
          'Bu yüzden yaptığımız her işi fotoğrafla kayda alıyoruz: sökülen parça, değiştirilen filtre, temizlenen deniz suyu devresi, ölçülen akü voltajı. Rapor, sizin orada olup olmamanızdan bağımsız olarak aynı bilgiyi veriyor.',
          'Rutin bakım takvimi tekne tipine ve kullanım yoğunluğuna göre çıkarılır. Kışlama ve sezon açılışı ayrı kontrol listeleriyle yürütülür; hiçbiri "genel bakım yapıldı" satırıyla geçiştirilmez.',
        ],
        en: [
          'The commonest problem in yacht maintenance is work that was never done looking as though it was. The boat sits in the water, nothing shows from outside, and the difference surfaces mid-season at the worst possible moment.',
          'So every job we carry out is photographed: the part removed, the filter changed, the raw-water circuit cleaned, the battery voltage measured. The report tells you the same thing whether or not you were there.',
          'A routine schedule is drawn up around the boat type and how hard she is used. Winterisation and fit-out run to separate checklists; neither is waved through with a line saying "general service carried out".',
        ],
      },
      photo: 'engine-room',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Kapsam', en: 'Scope' },
      title: { tr: 'Yürüttüğümüz işler', en: 'The work we carry out' },
      columns: 3,
      tone: 'navy',
      items: [
        {
          code: 'ENG',
          title: { tr: 'Makine bakımı', en: 'Engine servicing' },
          body: {
            tr: 'Yağ ve filtre değişimi, deniz suyu devresi, empeller, kayış ve hortum kontrolü, egzoz hattı.',
            en: 'Oil and filter changes, raw-water circuit, impellers, belts and hoses, exhaust line.',
          },
        },
        {
          code: 'ELE',
          title: { tr: 'Elektrik', en: 'Electrics' },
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
        {
          code: 'WIN',
          title: { tr: 'Kışlama', en: 'Winterisation' },
          body: {
            tr: 'Devrelerin boşaltılması, antifriz, akü koruma, branda ve havalandırma düzeni.',
            en: 'Draining systems, antifreeze, battery conservation, covers and ventilation.',
          },
        },
        {
          code: 'FIT',
          title: { tr: 'Sezon açılışı', en: 'Season fit-out' },
          body: {
            tr: 'Zehirli boya, anot değişimi, pervane ve şaft kontrolü, sistemlerin devreye alınması.',
            en: 'Antifouling, anode renewal, propeller and shaft checks, recommissioning of systems.',
          },
        },
        {
          code: 'FLT',
          title: { tr: 'Arıza müdahalesi', en: 'Breakdown response' },
          body: {
            tr: 'Sezon içinde çıkan arızalara yerinde müdahale; parça temini ve gerekiyorsa servise yönlendirme.',
            en: 'On-site response to in-season faults, parts sourcing and referral to a yard where needed.',
          },
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Süreç', en: 'Process' },
      title: { tr: 'Bir bakım işi nasıl yürür', en: 'How a maintenance job runs' },
      tone: 'muted',
      items: [
        {
          title: { tr: 'Tekne durum tespiti', en: 'Condition survey' },
          body: {
            tr: 'Mevcut durum yerinde incelenir; yapılması gerekenler öncelik sırasıyla ve fotoğraflarla listelenir.',
            en: 'The current condition is inspected on site and the work needed is listed in priority order, with photographs.',
          },
        },
        {
          title: { tr: 'Teklif ve onay', en: 'Quotation and approval' },
          body: {
            tr: 'Kalem kalem teklif verilir. Onaylamadığınız hiçbir iş yapılmaz; iş sırasında çıkan ek kalem ayrıca sorulur.',
            en: 'A line-by-line quotation is given. Nothing is done without your approval, and anything discovered mid-job is raised separately.',
          },
        },
        {
          title: { tr: 'Uygulama', en: 'Execution' },
          body: {
            tr: 'İş yapılır, her adım fotoğraflanır; değişen parçaların eskileri talep hâlinde saklanır.',
            en: 'The work is carried out and each step photographed; replaced parts are kept on request.',
          },
        },
        {
          title: { tr: 'Rapor ve takvim', en: 'Report and schedule' },
          body: {
            tr: 'Fotoğraflı iş raporu iletilir; bir sonraki bakımın ne zaman gerektiği takvime yazılır.',
            en: 'A photo-documented report is issued and the next service date is put in the calendar.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Kapsamımızın sınırı', en: 'Where our scope ends' },
      body: {
        tr: 'Rutin bakım, arıza müdahalesi ve sezon hazırlığı yapıyoruz. Gövde onarımı, motor revizyonu, boya ve büyük tadilat gibi tersane işleri kapsamımız dışındadır; bu işlerde uygun tersaneye yönlendirir ve isterseniz süreci sizin adınıza takip ederiz.',
        en: 'We carry out routine maintenance, breakdown response and seasonal preparation. Hull repair, engine overhaul, paintwork and major refit are yard work and fall outside our scope; we refer you to a suitable yard and, if you wish, follow the job on your behalf.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['delivery', 'crew', 'insights'],
    },
  ],
}
