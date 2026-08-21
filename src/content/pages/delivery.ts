import type { PageContent } from '../blocks'

export const deliveryPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 01', en: 'Service 01' },
    title: {
      tr: 'Yatınız gitmesi gereken yere, siz gemide olmadan gider',
      en: 'Your yacht reaches her destination without you having to be aboard',
    },
    lead: {
      tr: 'Transfer seferi, tekneyi bir noktadan diğerine götürmekten ibaret değildir: sefer öncesi kontrol, hava penceresi, rota planı ve varışta düzgün bir teslim gerektirir.',
      en: 'A delivery passage is more than moving a boat from A to B: it needs a pre-departure inspection, a weather window, a passage plan and a proper handover on arrival.',
    },
    image: 'hero-delivery',
    meta: [
      { term: { tr: 'Kapsam', en: 'Coverage' }, value: { tr: 'Ege · Akdeniz · Marmara', en: 'Aegean · Med · Marmara' } },
      { term: { tr: 'Ekip', en: 'Crew' }, value: { tr: 'Belgeli kaptan ve mürettebat', en: 'Certificated master and crew' } },
      { term: { tr: 'Raporlama', en: 'Reporting' }, value: { tr: 'Günlük pozisyon bilgisi', en: 'Daily position report' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: {
        tr: 'Sefer, limandan çıkmadan önce başlar',
        en: 'The passage begins before she leaves the berth',
      },
      body: {
        tr: [
          'Bir transfer talebi geldiğinde ilk yaptığımız şey tarih vermek değil, tekneyi görmektir. Makine saatleri, yakıt ve su kapasitesi, akü durumu, yelken ve donanım, can salı ve yangın tüplerinin geçerlilik tarihleri — bunlar sefer süresini ve riski belirleyen şeylerdir.',
          'Ardından güzergâh ve hava penceresi çalışılır. Ege’de öğleden sonra kuvvetlenen rüzgâr ile Akdeniz’in yaz sakinliği aynı planı kaldırmaz; sığınma limanları ve alternatif duraklar sefer başlamadan belirlenir.',
          'Sefer boyunca günlük pozisyon ve durum bilgisi paylaşılır. Varışta tekne, teslim tutanağıyla ve varsa yol boyunca fark edilen teknik notlarla birlikte teslim edilir.',
        ],
        en: [
          'When a delivery enquiry comes in, the first thing we do is look at the boat, not quote a date. Engine hours, fuel and water capacity, battery condition, rig and sails, the expiry dates on the liferaft and extinguishers — these are what set the duration and the risk.',
          'Then the route and weather window are worked out. An afternoon breeze building in the Aegean and a calm Mediterranean summer do not tolerate the same plan; ports of refuge and alternative stops are fixed before departure.',
          'Position and status are reported daily during the passage. On arrival the boat is handed over with a delivery note and any technical observations picked up along the way.',
        ],
      },
      photo: 'story-delivery',
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Süreç', en: 'Process' },
      title: { tr: 'Talepten teslime beş adım', en: 'Five steps from enquiry to handover' },
      tone: 'muted',
      items: [
        {
          title: { tr: 'Tekne kontrolü', en: 'Vessel inspection' },
          body: {
            tr: 'Makine, donanım, elektrik, emniyet ekipmanı ve belge geçerlilikleri yerinde incelenir; eksikler yazılı olarak bildirilir.',
            en: 'Machinery, rig, electrics, safety equipment and certificate validity are checked on site, and any shortfalls reported in writing.',
          },
        },
        {
          title: { tr: 'Rota ve süre planı', en: 'Route and schedule' },
          body: {
            tr: 'Güzergâh, günlük mesafe, yakıt/ikmal noktaları ve sığınma limanları belirlenir; gerçekçi bir varış aralığı verilir.',
            en: 'Route, daily distances, fuelling stops and ports of refuge are set, and a realistic arrival window is given.',
          },
        },
        {
          title: { tr: 'Ekip ve evrak', en: 'Crew and paperwork' },
          body: {
            tr: 'Sefere uygun kaptan ve mürettebat belirlenir; sigorta, liman çıkış işlemleri ve gerekli izinler hazırlanır.',
            en: 'A master and crew suited to the passage are assigned, and insurance, port clearance and permits are prepared.',
          },
        },
        {
          title: { tr: 'Hava penceresi ve kalkış', en: 'Weather window and departure' },
          body: {
            tr: 'Tahminler takip edilir; pencere uygun olduğunda kalkılır. Uygun değilse beklenir — takvim uğruna denize çıkılmaz.',
            en: 'Forecasts are monitored and departure is taken when the window is right. If it is not, we wait; no one sails to protect a calendar.',
          },
        },
        {
          title: { tr: 'Teslim ve rapor', en: 'Handover and report' },
          body: {
            tr: 'Varışta bağlama, temizlik ve teslim tutanağı; sefer boyunca fark edilen teknik notlar ayrıca iletilir.',
            en: 'Mooring, cleaning and a signed delivery note on arrival, plus a separate note of anything technical observed on passage.',
          },
        },
      ],
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Tekne tipleri', en: 'Vessel types' },
      title: { tr: 'Transferini yaptığımız tekneler', en: 'The boats we deliver' },
      columns: 2,
      items: [
        {
          code: 'MY',
          title: { tr: 'Motor yat', en: 'Motor yacht' },
          body: {
            tr: 'Fly ve sedan tipler. Makine saatleri, yakıt tüketimi ve ikmal noktaları sefer planının belirleyicisidir.',
            en: 'Flybridge and sedan types. Engine hours, consumption and fuelling stops shape the plan.',
          },
        },
        {
          code: 'SY',
          title: { tr: 'Yelkenli yat', en: 'Sailing yacht' },
          body: {
            tr: 'Tek ve çift direkli tekneler. Rüzgâr penceresi, yelken durumu ve donanım bakımı öncelikli.',
            en: 'Sloops and ketches. Wind window, sail condition and rig maintenance come first.',
          },
        },
        {
          code: 'CAT',
          title: { tr: 'Katamaran', en: 'Catamaran' },
          body: {
            tr: 'Geniş kirişli tekneler. Bağlama yeri ve marina uygunluğu varıştan önce teyit edilir.',
            en: 'Wide-beam boats. Berth availability is confirmed before arrival.',
          },
        },
        {
          code: 'GUL',
          title: { tr: 'Gulet', en: 'Gulet' },
          body: {
            tr: 'Ahşap tekneler. Güverte ve gövde bakımı, mürettebat ihtiyacı ayrıca planlanır.',
            en: 'Timber boats. Deck and hull care and crew needs are planned separately.',
          },
        },
      ],
      tone: 'navy',
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Teklif için', en: 'For a quote' },
      title: { tr: 'Bize iletmeniz gerekenler', en: 'What we need from you' },
      lead: {
        tr: 'Bunlar elimizde olduğunda gerçekçi bir süre ve fiyat verebiliriz; olmadığında verilen rakam tahmindir.',
        en: 'With these in hand we can give a realistic duration and price; without them any figure is a guess.',
      },
      items: [
        {
          term: { tr: 'Tekne', en: 'The boat' },
          value: { tr: 'Marka, model, boy ve yapım yılı.', en: 'Make, model, length and year of build.' },
        },
        {
          term: { tr: 'Güzergâh', en: 'Route' },
          value: { tr: 'Çıkış ve varış limanı veya marinası.', en: 'Departure and arrival port or marina.' },
        },
        {
          term: { tr: 'Tarih', en: 'Dates' },
          value: { tr: 'Planlanan kalkış tarihi ve varsa esneklik payı.', en: 'Planned departure and any flexibility.' },
        },
        {
          term: { tr: 'Teknik durum', en: 'Technical condition' },
          value: {
            tr: 'Son bakım tarihi, bilinen arıza veya kısıt; tekne uzun süredir bekliyorsa bunu belirtin.',
            en: 'Last service, any known faults or limitations; say so if she has been laid up for a while.',
          },
        },
        {
          term: { tr: 'Sigorta', en: 'Insurance' },
          value: {
            tr: 'Mevcut poliçenin transfer seferini kapsayıp kapsamadığı.',
            en: 'Whether the existing policy covers a delivery passage.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'hero-insights',
      height: 'short',
      caption: {
        tr: 'Hava penceresi uygun değilse beklenir — takvim uğruna denize çıkılmaz.',
        en: 'If the window is not right we wait; no one sails to protect a calendar.',
      },
    },
    {
      type: 'callout',
      title: { tr: 'Sigorta konusunu baştan konuşalım', en: 'Let us settle insurance up front' },
      body: {
        tr: 'Çoğu tekne poliçesi transfer seferini ya kapsamaz ya da belirli koşullara bağlar: kaptan yeterliliği, mürettebat sayısı, mevsim ve mesafe sınırı gibi. Sefer öncesinde poliçenizi birlikte gözden geçirmemiz, sonradan çıkacak sorunların çoğunu ortadan kaldırır.',
        en: 'Most yacht policies either exclude delivery passages or attach conditions to them: skipper qualification, crew numbers, season and distance limits. Going through your policy together before departure removes most of what would otherwise surface later.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['crew', 'maintenance', 'operations'],
    },
  ],
}
