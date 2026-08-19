import type { PageContent } from '../blocks'

export const crewingPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 04', en: 'Service 04' },
    title: {
      tr: 'Belgesi tam, işi bilen personel',
      en: 'Fully certificated people who know the job',
    },
    lead: {
      tr: 'Römorkör, hizmet teknesi ve saha operasyonları için kaptan, makinist, zabit ve tayfa temin ediyoruz. Belge geçerliliği ve vardiya planlaması bizim takibimizde.',
      en: 'We supply masters, engineers, officers and ratings for tugs, workboats and shore operations, and we keep certificate validity and shift planning under our own follow-up.',
    },
    image: 'port-night',
    meta: [
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Güverte · Makine', en: 'Deck · Engine' } },
      { term: { tr: 'Uygunluk', en: 'Compliance' }, value: { tr: 'STCW · Sağlık raporu', en: 'STCW · Medical' } },
      { term: { tr: 'Süre', en: 'Duration' }, value: { tr: 'Vardiya · Sefer · Dönem', en: 'Shift · Voyage · Period' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: { tr: 'Eksik personel, duran operasyondur', en: 'A missing crew member is a stopped operation' },
      body: {
        tr: [
          'Bir römorkörün çalışabilmesi için yalnızca makinesinin sağlam olması yetmez; belgesi geçerli, o tekneyi tanıyan bir ekibin gemide olması gerekir. Tek bir eksik belge operasyonu durdurur.',
          'Bizim yaptığımız iş isim listesi göndermek değildir. Talep edilen göreve uygun yeterlik belgesi, sağlık raporu, STCW sertifikaları ve tekne tipine dair deneyim önceden doğrulanır; personel sahaya belgeleri tam gider.',
          'Kısa süreli vardiya boşluğu, sefer bazlı ihtiyaç veya dönemsel kadro takviyesi — üçü de farklı planlama gerektirir. Hangi model olduğunu baştan netleştirir, buna göre yedekleme kurgularız.',
        ],
        en: [
          'A tug does not work simply because its engine is sound; it needs a crew with valid certificates who know that particular boat. One missing document stops the operation.',
          'Our job is not to send a list of names. The certificate of competency for the rank, the medical certificate, STCW documentation and experience on the vessel type are verified in advance; people arrive on site with their papers complete.',
          'A short shift gap, a voyage-based requirement and a seasonal reinforcement are three different planning problems. We establish which one it is at the outset and build the cover accordingly.',
        ],
      },
      photo: 'quay-aerial',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Görevler', en: 'Ranks' },
      title: { tr: 'Temin ettiğimiz pozisyonlar', en: 'Positions we supply' },
      columns: 3,
      tone: 'muted',
      items: [
        {
          code: 'MST',
          title: { tr: 'Kaptan', en: 'Master' },
          body: {
            tr: 'Römorkör ve hizmet teknesi kaptanlığı; refakat, çekme ve manevra deneyimi aranır.',
            en: 'Tug and workboat masters, with escort, towing and manoeuvring experience required.',
          },
        },
        {
          code: 'OFF',
          title: { tr: 'Güverte zabiti', en: 'Deck officer' },
          body: {
            tr: 'Vardiya zabitliği, seyir ve güverte operasyonlarının yürütülmesi.',
            en: 'Watchkeeping, navigation and the running of deck operations.',
          },
        },
        {
          code: 'ENG',
          title: { tr: 'Makine zabiti', en: 'Engineer' },
          body: {
            tr: 'Baş mühendis ve vardiya mühendisi; ana makine ve yardımcı sistem sorumluluğu.',
            en: 'Chief and watchkeeping engineers, responsible for main and auxiliary machinery.',
          },
        },
        {
          code: 'AB',
          title: { tr: 'Usta gemici', en: 'Able seaman' },
          body: {
            tr: 'Halat, bağlama ve güverte işleri; çekme donanımının hazırlanması.',
            en: 'Lines, mooring and deck work, including preparation of towing gear.',
          },
        },
        {
          code: 'OIL',
          title: { tr: 'Yağcı', en: 'Oiler / motorman' },
          body: {
            tr: 'Makine dairesi vardiya desteği ve bakım işleri.',
            en: 'Engine room watch support and maintenance duties.',
          },
        },
        {
          code: 'CK',
          title: { tr: 'Aşçı', en: 'Cook' },
          body: {
            tr: 'Uzun süreli seferlerde ve sürekli vardiya düzeninde iaşe.',
            en: 'Catering on longer voyages and continuous watch rotations.',
          },
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Süreç', en: 'Process' },
      title: { tr: 'Talepten sahaya dört adım', en: 'Four steps from request to site' },
      items: [
        {
          title: { tr: 'İhtiyacın tanımlanması', en: 'Defining the requirement' },
          body: {
            tr: 'Görev, tekne tipi, süre, çalışma bölgesi ve vardiya düzeni netleştirilir. Aranan deneyim burada belirlenir.',
            en: 'Rank, vessel type, duration, area of operation and watch pattern are established, along with the experience sought.',
          },
        },
        {
          title: { tr: 'Aday değerlendirme', en: 'Candidate assessment' },
          body: {
            tr: 'Yeterlik belgesi, sağlık raporu, STCW sertifikaları ve geçmiş hizmet kayıtları kontrol edilir.',
            en: 'Certificate of competency, medical fitness, STCW certification and past service records are checked.',
          },
        },
        {
          title: { tr: 'Belge ve uygunluk teyidi', en: 'Documentation check' },
          body: {
            tr: 'Belgelerin geçerlilik tarihleri, bayrak devleti onayları ve varsa liman giriş izinleri doğrulanır.',
            en: 'Expiry dates, flag state endorsements and any port access permissions are verified.',
          },
        },
        {
          title: { tr: 'Sahaya intikal ve takip', en: 'Mobilisation and follow-up' },
          body: {
            tr: 'Personel sahaya yönlendirilir; vardiya değişimi, belge yenileme ve yedekleme takip edilir.',
            en: 'Personnel are mobilised, and shift changes, certificate renewals and cover are tracked.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'turkish-port',
      height: 'short',
      caption: {
        tr: 'Operasyonun sürekliliği kadroya bağlıdır — yedek planı olmayan vardiya, plan değildir.',
        en: 'Continuity depends on the roster; a watch without a back-up plan is not a plan.',
      },
    },
    {
      type: 'callout',
      title: { tr: 'Belge takibi bizde kalır', en: 'Certificate tracking stays with us' },
      body: {
        tr: 'Temin ettiğimiz personelin belge geçerlilik tarihleri takip edilir; süresi dolmadan önce yenileme veya değişim planlanır. Sürprizi denizde değil, takvimde yaşarsınız.',
        en: 'We track the validity of our people’s certificates and plan renewal or replacement before expiry. The surprise happens in the calendar, not at sea.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['trials', 'towage', 'marineServices'],
    },
  ],
}
