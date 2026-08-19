import type { PageContent } from '../blocks'

export const projectCargoPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 03', en: 'Service 03' },
    title: {
      tr: 'Standart dışı yük, standart dışı planlama ister',
      en: 'Non-standard cargo demands non-standard planning',
    },
    lead: {
      tr: 'Ağır ve gabari dışı yüklerde iş, gemi bulmakla başlamaz. Yükün fabrika çıkışından teslim noktasına kadar izleyeceği yol; vinç kapasitesi, rıhtım dayanımı, güzergâh gabarisi ve izinlerle birlikte kurgulanır.',
      en: 'With heavy and out-of-gauge cargo the job does not start with finding a vessel. The route from works gate to delivery point is designed together with crane capacity, quay strength, route clearances and permits.',
    },
    meta: [
      { term: { tr: 'Yük tipi', en: 'Cargo type' }, value: { tr: 'Heavy lift · OOG', en: 'Heavy lift · OOG' } },
      { term: { tr: 'Yöntem', en: 'Method' }, value: { tr: 'Lo-Lo · Ro-Ro · SPMT', en: 'Lo-Lo · Ro-Ro · SPMT' } },
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Fabrika → teslim', en: 'Works → delivery' } },
    ],
    image: 'project-blades-deck',
  },
  cta: 'charter',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: {
        tr: 'Zincirin en zayıf halkası, tüm sevkiyatı belirler',
        en: 'The weakest link in the chain decides the whole shipment',
      },
      body: {
        tr: [
          'Bir proje yükünde gemiyi bulmak genellikle en kolay adımdır. Asıl belirleyici olan, yükün geçmesi gereken en dar nokta: bir köprü yüksekliği, bir rıhtım taşıma kapasitesi ya da bir vinç kancasının erişemediği yarım metre.',
          'Bu nedenle planlamaya yükün ölçü ve ağırlık merkezinden başlarız. Ardından yükleme yöntemi (gemi vinci, kıyı vinci, ro-ro rampası veya SPMT), sabitleme hesabı, liman uygunluğu ve kara bacağı sırasıyla çözülür.',
          'Her adımın bir sorumlusu ve bir zaman penceresi vardır. Adımlar arasındaki boşluklar — beklemeler, evrak eksikleri ve izin süreçleri — projelerde en çok maliyet üreten alandır; koordinasyonun asıl işi buradadır.',
        ],
        en: [
          'On a project shipment, finding the vessel is usually the easy part. What actually governs the plan is the tightest point on the route: a bridge clearance, a quay bearing limit, or the half metre a crane hook cannot reach.',
          'So planning starts from the dimensions and centre of gravity of the piece. Loading method follows — ship gear, shore crane, ro-ro ramp or SPMT — then the securing calculation, port suitability and the inland leg.',
          'Every step has an owner and a time window. The gaps between steps — waiting, missing paperwork, permit processes — are where project costs are actually generated; that is where the coordination work sits.',
        ],
      },
      photo: 'project-blades-sea',
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Planlama', en: 'Planning' },
      title: { tr: 'Proje sevkiyatının adımları', en: 'The steps of a project shipment' },
      items: [
        {
          title: { tr: 'Yük etüdü', en: 'Cargo survey' },
          body: {
            tr: 'Parça bazında ölçü, ağırlık, ağırlık merkezi, kaldırma noktaları ve hassasiyet sınırları belirlenir. Teknik çizim yoksa saha ölçümü yapılır.',
            en: 'Dimensions, weight, centre of gravity, lifting points and sensitivity limits are established per piece. Where drawings are absent, the piece is measured on site.',
          },
        },
        {
          title: { tr: 'Güzergâh ve liman etüdü', en: 'Route and port survey' },
          body: {
            tr: 'Fabrika çıkışından rıhtıma kadar gabari, köprü yüksekliği, viraj yarıçapı ve zemin taşıma kapasitesi kontrol edilir; rıhtım ve vinç uygunluğu doğrulanır.',
            en: 'Clearances, bridge heights, turning radii and ground bearing capacity are checked from works gate to quay, and berth and crane suitability confirmed.',
          },
        },
        {
          title: { tr: 'Yöntem ve ekipman seçimi', en: 'Method and equipment selection' },
          body: {
            tr: 'Lo-Lo, Ro-Ro veya SPMT arasında seçim yapılır; sapan, traversa, yaygı ve destek malzemesi belirlenir.',
            en: 'The choice is made between Lo-Lo, Ro-Ro and SPMT; slings, spreader beams, mats and support materials are specified.',
          },
        },
        {
          title: { tr: 'Gemi seçimi ve sabitleme', en: 'Vessel selection and fixture' },
          body: {
            tr: 'Vinç kapasitesi, güverte dayanımı, ambar geometrisi ve tween deck yapısına göre uygun MPP/heavy lift tonajı sabitlenir.',
            en: 'Suitable MPP or heavy-lift tonnage is fixed against crane capacity, deck strength, hold geometry and tween deck arrangement.',
          },
        },
        {
          title: { tr: 'Bağlama planı ve onay', en: 'Lashing plan and approval' },
          body: {
            tr: 'Sabitleme hesabı hazırlanır; gerektiğinde sörvey ve klas onayı alınır. Bu adım atlanırsa risk denizde ortaya çıkar.',
            en: 'The securing calculation is prepared and, where required, surveyor and class approval obtained. Skipping this step moves the risk out to sea.',
          },
        },
        {
          title: { tr: 'Operasyon ve teslim', en: 'Operation and delivery' },
          body: {
            tr: 'Yükleme, seyir ve tahliye sahada takip edilir; kara bacağı ve nihai teslim koordine edilir.',
            en: 'Loading, voyage and discharge are supervised on site; the inland leg and final delivery are coordinated.',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Yük örnekleri', en: 'Typical cargoes' },
      title: { tr: 'Sıkça çalıştığımız proje yükleri', en: 'Project cargoes we work with regularly' },
      columns: 3,
      items: [
        {
          code: 'WND',
          title: { tr: 'Rüzgâr enerjisi bileşenleri', en: 'Wind energy components' },
          body: {
            tr: 'Kanat, kule sekmesi ve nasel; uzunluk ve hassasiyet nedeniyle özel istif ve sabitleme gerektirir.',
            en: 'Blades, tower sections and nacelles; length and sensitivity call for dedicated stowage and securing.',
          },
        },
        {
          code: 'IND',
          title: { tr: 'Endüstriyel üniteler', en: 'Industrial units' },
          body: {
            tr: 'Kazan, reaktör, kolon ve basınçlı kaplar; ağırlık merkezi ve kaldırma noktaları belirleyicidir.',
            en: 'Boilers, reactors, columns and pressure vessels; centre of gravity and lifting points govern the plan.',
          },
        },
        {
          code: 'PWR',
          title: { tr: 'Enerji ekipmanı', en: 'Power equipment' },
          body: {
            tr: 'Trafo, jeneratör ve türbin; darbe ve eğim toleransları nedeniyle kayıt cihazıyla izlenebilir.',
            en: 'Transformers, generators and turbines; shock and tilt tolerances often require monitored transport.',
          },
        },
        {
          code: 'MCH',
          title: { tr: 'Üretim hatları', en: 'Production lines' },
          body: {
            tr: 'Çok parçalı makine setleri; parça numaralandırma ve montaj sırasına göre yükleme planı yapılır.',
            en: 'Multi-piece machinery sets; loading is planned by part numbering and assembly sequence.',
          },
        },
        {
          code: 'CRN',
          title: { tr: 'Vinç ve iş makinesi', en: 'Cranes and heavy plant' },
          body: {
            tr: 'Paletli vinç, ekskavatör ve sondaj ekipmanı; ro-ro yöntemi çoğu zaman daha ekonomiktir.',
            en: 'Crawler cranes, excavators and drilling equipment; ro-ro is often the more economical method.',
          },
        },
        {
          code: 'STR',
          title: { tr: 'Çelik yapı ve modül', en: 'Steel structures and modules' },
          body: {
            tr: 'Köprü segmenti, çelik konstrüksiyon ve prefabrik modüller; gabari dışı ölçü yönetimi kritiktir.',
            en: 'Bridge segments, steel structures and prefabricated modules; managing out-of-gauge dimensions is critical.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Erken konuşulan proje, ucuz projedir', en: 'A project discussed early is a cheaper project' },
      body: {
        tr: 'Proje yükünde en pahalı kararlar, ihale aşamasında farkında olmadan verilenlerdir. Ölçü ve ağırlık belliyse, sipariş aşamasında yapılan bir sevkiyat etüdü çoğu zaman toplam maliyeti belirgin biçimde düşürür.',
        en: 'On project cargo the most expensive decisions are the ones taken unknowingly at tender stage. Once dimensions and weights are known, a transport study at order stage very often reduces total cost materially.',
      },
    },
    {
      type: 'photoband',
      image: 'project-cargo-hold',
      height: 'short',
      caption: {
        tr: 'Ambara yerleştirilmiş proje üniteleri — sabitleme planı yükleme öncesinde hazırlanır.',
        en: 'Project units stowed in the hold — the securing plan is prepared before loading begins.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['chartering', 'marineServices', 'cargoes'],
    },
  ],
}
