import type { PageContent } from '../blocks'

export const towagePage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 02', en: 'Service 02' },
    title: {
      tr: 'Kendi gücüyle gidemeyen her şey için',
      en: 'For everything that cannot get there on its own',
    },
    lead: {
      tr: 'Mavna, ponton, yüzer ekipman ve seyir kabiliyeti kısıtlı gemilerin limanlar arası çekilmesi. Çekme bir manevra değil, kendi planı olan bir seferdir.',
      en: 'Inter-port tows of barges, pontoons, floating equipment and vessels with restricted manoeuvrability. A tow is not a manoeuvre; it is a voyage with a plan of its own.',
    },
    image: 'barge-tow',
    meta: [
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Açık deniz yedekleme', en: 'Ocean & coastal towage' } },
      { term: { tr: 'Çekilen', en: 'Tow objects' }, value: { tr: 'Mavna · Ponton · Gemi', en: 'Barge · Pontoon · Vessel' } },
      { term: { tr: 'Erişim', en: 'Availability' }, value: { tr: '7/24', en: '24/7' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: { tr: 'Çekme, sefer gibi planlanır', en: 'A tow is planned like a voyage' },
      body: {
        tr: [
          'Bir mavnayı, pontonu, yüzer vinci ya da kendi gücüyle seyredemeyen bir gemiyi çekerken yapılan iş bir liman manevrası değildir: rota planı, hava penceresi, halat donanımı ve acil durum senaryosu gerektirir.',
          'Çekme öncesinde tow survey yapılır; bağlantı noktaları, halat ve zincir donanımı, yedek ekipman ve çekilen nesnenin denize elverişliliği kontrol edilir. Uzun mesafeli çekmelerde sigorta ve warranty surveyor onayı sürecin parçasıdır.',
          'Sefer boyunca pozisyon ve hava takibi sürdürülür. Koşullar kötüleştiğinde nereye sığınılacağı, sefer başlamadan önce belirlenmiş olur.',
        ],
        en: [
          'Towing a barge, pontoon, floating crane or a vessel that cannot proceed under her own power is not a harbour manoeuvre: it needs a route plan, a weather window, a towline arrangement and a contingency scenario.',
          'A tow survey is carried out beforehand: connection points, towline and chain arrangement, spare equipment and the seaworthiness of the towed object are all checked. On longer tows, insurance and warranty surveyor approval form part of the process.',
          'Position and weather are monitored throughout. Where to take shelter if conditions deteriorate is decided before the voyage begins, not during it.',
        ],
      },
      photo: 'coaster-underway',
      photoSide: 'left',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Çekilen nesneler', en: 'What we tow' },
      title: { tr: 'Düzenli olarak çektiğimiz üniteler', en: 'Units we tow regularly' },
      columns: 3,
      tone: 'navy',
      items: [
        {
          code: '01',
          title: { tr: 'Mavna ve ponton', en: 'Barges and pontoons' },
          body: {
            tr: 'Yüklü veya boş mavna, düz güverteli ponton ve kızaklanmış ünite sevkiyatı.',
            en: 'Loaded or empty barges, flat-top pontoons and skidded unit deliveries.',
          },
        },
        {
          code: '02',
          title: { tr: 'Yüzer ekipman', en: 'Floating equipment' },
          body: {
            tr: 'Yüzer vinç, tarak gemisi, yüzer havuz ve benzeri kendi gücüyle seyredemeyen üniteler.',
            en: 'Floating cranes, dredgers, floating docks and similar units without their own propulsion.',
          },
        },
        {
          code: '03',
          title: { tr: 'Seyir kabiliyeti kısıtlı gemiler', en: 'Vessels with restricted manoeuvrability' },
          body: {
            tr: 'Makine arızası, tersaneye teslim veya söküme gidiş gibi durumlarda çekilen gemiler.',
            en: 'Vessels under tow for machinery failure, yard delivery or delivery to recycling.',
          },
        },
        {
          code: '04',
          title: { tr: 'Yeni inşa teslimleri', en: 'Newbuilding deliveries' },
          body: {
            tr: 'Tersaneden donatım rıhtımına veya teslim limanına yapılan çekme seferleri.',
            en: 'Tows from the building berth to the outfitting quay or delivery port.',
          },
        },
        {
          code: '05',
          title: { tr: 'Proje üniteleri', en: 'Project units' },
          body: {
            tr: 'Deniz üzerinden taşınan büyük çelik yapı, modül ve ağır ünite sevkiyatları.',
            en: 'Large steel structures, modules and heavy units moved by sea.',
          },
        },
        {
          code: '06',
          title: { tr: 'Pozisyonlama', en: 'Positioning' },
          body: {
            tr: 'Yüzer ünitenin şamandıraya, iskeleye veya kurulum noktasına hassas biçimde yerleştirilmesi.',
            en: 'Precise placement of a floating unit at a buoy, jetty or installation point.',
          },
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Süreç', en: 'Process' },
      title: { tr: 'Talepten teslime beş adım', en: 'Five steps from enquiry to delivery' },
      items: [
        {
          title: { tr: 'Tow survey', en: 'Tow survey' },
          body: {
            tr: 'Çekilecek ünitenin boyutları, deplasmanı, bağlantı noktaları ve denize elverişliliği yerinde incelenir.',
            en: 'Dimensions, displacement, connection points and seaworthiness of the tow are inspected on site.',
          },
        },
        {
          title: { tr: 'Güç ve donanım hesabı', en: 'Power and rigging calculation' },
          body: {
            tr: 'Gereken bollard pull hesaplanır; ana halat, yedek halat, zincir ve bağlantı ekipmanı belirlenir.',
            en: 'Required bollard pull is calculated; main line, emergency line, chain and connection gear are specified.',
          },
        },
        {
          title: { tr: 'Rota ve hava penceresi', en: 'Route and weather window' },
          body: {
            tr: 'Rota, sığınma limanları ve hava penceresi planlanır; mevsimsel kısıtlar hesaba katılır.',
            en: 'Route, ports of refuge and weather window are planned, allowing for seasonal restrictions.',
          },
        },
        {
          title: { tr: 'İzin ve onaylar', en: 'Permits and approvals' },
          body: {
            tr: 'Liman otoritesi bildirimi, geçiş izinleri ve gerekiyorsa warranty surveyor onayı tamamlanır.',
            en: 'Port authority notification, transit permissions and, where required, warranty surveyor approval are completed.',
          },
        },
        {
          title: { tr: 'Sefer ve teslim', en: 'Voyage and delivery' },
          body: {
            tr: 'Pozisyon ve hava takibi sürdürülür; varışta çözme ve teslim koordine edilir.',
            en: 'Position and weather are monitored throughout; casting off and handover are coordinated on arrival.',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'photoband',
      image: 'terminal-aerial',
      caption: {
        tr: 'Hava penceresi ve halat donanımı sefer öncesinde planlanır — denizde düzeltme şansı azdır.',
        en: 'Weather window and towline arrangement are planned before departure; at sea there is little room to correct.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['escortTowage', 'trials', 'emergency'],
    },
  ],
}
