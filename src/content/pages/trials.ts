import type { PageContent } from '../blocks'

export const trialsPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 03', en: 'Service 03' },
    title: {
      tr: 'Ölçülmemiş performans, kâğıt üzerindeki performanstır',
      en: 'Unmeasured performance is performance on paper only',
    },
    lead: {
      tr: 'Römorkörler için bollard pull testi, gemiler için hız, manevra ve makine deneme seferleri. Test düzeneğini kurar, ölçümü yürütür, klas ve armatör katılımını koordine ederiz.',
      en: 'Bollard pull tests for tugs and speed, manoeuvring and machinery trials for vessels. We set up the test, run the measurement and coordinate class and owner attendance.',
    },
    image: 'coaster-underway',
    meta: [
      { term: { tr: 'Test tipleri', en: 'Test types' }, value: { tr: 'Bollard pull · Deneme seferi', en: 'Bollard pull · Sea trials' } },
      { term: { tr: 'Katılım', en: 'Attendance' }, value: { tr: 'Klas · Armatör · Sörveyör', en: 'Class · Owner · Surveyor' } },
      { term: { tr: 'Çıktı', en: 'Output' }, value: { tr: 'Ölçüm raporu', en: 'Measurement report' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Bollard pull testi', en: 'Bollard pull test' },
      title: { tr: 'Römorkörün gerçek çekme gücü', en: 'What a tug can actually pull' },
      body: {
        tr: [
          'Bollard pull, römorkörün sabit durumda uygulayabildiği statik çekme kuvvetidir ve römorkörün ticari kimliğidir. Sözleşmelerde, refakat zorunluluklarında ve sigorta değerlendirmelerinde bu rakam esas alınır.',
          'Testin geçerli sayılması için düzeneğin doğru kurulması gerekir: yeterli su derinliği, akıntının ve rüzgârın sınır değerlerin altında olması, halat boyunun standarda uygunluğu ve kalibreli yük hücresi. Bunlardan biri eksikse ölçüm rakam üretir ama sertifika üretmez.',
          'Biz test sahasının seçimi, bağlama düzeneği, kalibreli ölçüm ekipmanı, kayıt ve klas sörveyörünün katılımını organize ediyoruz. Çıktı, tarih ve koşullarıyla birlikte kayıt altına alınmış bir ölçüm raporudur.',
        ],
        en: [
          'Bollard pull is the static pulling force a tug can apply while stationary, and it is the tug’s commercial identity. Contracts, escort requirements and insurance assessments all rest on that figure.',
          'For the test to stand up, the set-up must be right: sufficient water depth, current and wind within limits, towline length to standard, and a calibrated load cell. If any of these is missing, the measurement produces a number but not a certificate.',
          'We organise the test site, the mooring arrangement, calibrated measurement equipment, recording and the attendance of the class surveyor. The output is a measurement report documented together with the date and the conditions.',
        ],
      },
      photo: 'vessel-bow-berth',
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Test koşulları', en: 'Test conditions' },
      title: { tr: 'Geçerli bir bollard pull testinin şartları', en: 'What makes a bollard pull test valid' },
      lead: {
        tr: 'Aşağıdakiler sağlanmadan yapılan ölçüm, sertifikaya dönüşmez.',
        en: 'A measurement taken without the following does not become a certificate.',
      },
      tone: 'muted',
      items: [
        {
          term: { tr: 'Su derinliği', en: 'Water depth' },
          value: {
            tr: 'Sığ suda pervane verimi düşer ve ölçüm gerçeği yansıtmaz; test sahası yeterli derinlikte seçilir.',
            en: 'In shallow water propeller efficiency drops and the reading misrepresents reality; the site is chosen with adequate depth.',
          },
        },
        {
          term: { tr: 'Hava ve akıntı', en: 'Wind and current' },
          value: {
            tr: 'Rüzgâr ve akıntı sınır değerlerin altında olmalıdır; aksi halde ölçüme dış kuvvet karışır.',
            en: 'Wind and current must stay below limits, otherwise external forces contaminate the reading.',
          },
        },
        {
          term: { tr: 'Halat boyu', en: 'Towline length' },
          value: {
            tr: 'Sabit noktaya olan mesafe, pervane akımının yansımasını önleyecek kadar uzun olmalıdır.',
            en: 'The distance to the fixed point must be long enough to prevent propeller wash reflection.',
          },
        },
        {
          term: { tr: 'Kalibreli ölçüm', en: 'Calibrated measurement' },
          value: {
            tr: 'Geçerli kalibrasyon sertifikası olan yük hücresi ve kayıt cihazı kullanılır.',
            en: 'A load cell and recorder with valid calibration certificates are used.',
          },
        },
        {
          term: { tr: 'Süre ve kayıt', en: 'Duration and recording' },
          value: {
            tr: 'Belirlenen süre boyunca sürekli kayıt alınır; anlık tepe değeri değil, kararlı hâl esas alınır.',
            en: 'Recording is continuous over a set period; the steady-state value is taken, not an instantaneous peak.',
          },
        },
        {
          term: { tr: 'Sörveyör katılımı', en: 'Surveyor attendance' },
          value: {
            tr: 'Sertifikanın klas kuruluşu veya bağımsız sörveyör gözetiminde düzenlenmesi sağlanır.',
            en: 'The certificate is issued under the attendance of a class society or independent surveyor.',
          },
        },
      ],
    },
    {
      type: 'prose',
      eyebrow: { tr: 'Gemi deneme seferleri', en: 'Sea trials' },
      title: { tr: 'Yeni inşa ve onarım sonrası doğrulama', en: 'Verification after newbuilding and repair' },
      body: {
        tr: [
          'Deneme seferi, geminin sözleşmede taahhüt edilen performansı gerçekten verip vermediğinin ölçüldüğü seferdir. Yeni inşa tesliminden önce ve büyük makine onarımlarından sonra yapılır.',
          'Kapsam işe göre değişir: hız denemesi, dönüş dairesi, zigzag manevrası, tornistan (crash-stop), demir denemesi, dümen ve makine yük testleri, titreşim ve gürültü ölçümü.',
          'Bizim rolümüz seferin organizasyonudur — saha ve zaman planı, gerekiyorsa refakat römorkörü, ölçüm ekibi, klas ve armatör temsilcilerinin katılımı ve sonucun raporlanması.',
        ],
        en: [
          'A sea trial is the voyage where it is measured whether the vessel actually delivers the performance promised in the contract. It is run before newbuilding delivery and after major machinery repairs.',
          'Scope varies with the job: speed trial, turning circle, zigzag manoeuvre, crash-stop, anchor trial, steering and machinery load tests, vibration and noise measurement.',
          'Our role is to organise the voyage — area and time planning, an escort tug where required, the measurement team, attendance of class and owner representatives, and reporting of the result.',
        ],
      },
      photoSide: 'left',
      photo: 'harbour-aerial',
      tone: 'light',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Deneme kapsamı', en: 'Trial scope' },
      title: { tr: 'Yürüttüğümüz test kalemleri', en: 'Test items we run' },
      columns: 3,
      items: [
        {
          code: 'SPD',
          title: { tr: 'Hız denemesi', en: 'Speed trial' },
          body: {
            tr: 'Ölçülü mesafede farklı devirlerde hız ve güç ilişkisinin kayda alınması.',
            en: 'Recording the speed–power relationship at several revolutions over a measured distance.',
          },
        },
        {
          code: 'TRN',
          title: { tr: 'Dönüş dairesi', en: 'Turning circle' },
          body: {
            tr: 'Sancak ve iskele tam dümende dönüş çapı, ilerleme ve yanal kayma ölçümü.',
            en: 'Measuring advance, transfer and tactical diameter at hard-over helm both ways.',
          },
        },
        {
          code: 'ZIG',
          title: { tr: 'Zigzag manevrası', en: 'Zigzag manoeuvre' },
          body: {
            tr: 'Geminin dümene tepki süresi ve yön kararlılığının belirlenmesi.',
            en: 'Determining the vessel’s response time to helm and its directional stability.',
          },
        },
        {
          code: 'STP',
          title: { tr: 'Tornistan (crash-stop)', en: 'Crash-stop' },
          body: {
            tr: 'Tam yoldan tam tornistana geçişte durma mesafesi ve süresinin ölçülmesi.',
            en: 'Measuring stopping distance and time from full ahead to full astern.',
          },
        },
        {
          code: 'ANC',
          title: { tr: 'Demir denemesi', en: 'Anchor trial' },
          body: {
            tr: 'Irgat kapasitesi, zincir salma ve virâ sürelerinin doğrulanması.',
            en: 'Verifying windlass capacity and the times for paying out and heaving the cable.',
          },
        },
        {
          code: 'MCH',
          title: { tr: 'Makine yük testi', en: 'Machinery load test' },
          body: {
            tr: 'Ana makine ve jeneratörlerin belirlenen yük kademelerinde çalıştırılması ve izlenmesi.',
            en: 'Running and monitoring main engine and generators at defined load steps.',
          },
        },
      ],
      tone: 'navy',
    },
    {
      type: 'callout',
      title: { tr: 'Testin değeri, koşullarının kayıtlı olmasındadır', en: 'A test is worth what its conditions record' },
      body: {
        tr: 'Rakamın kendisi kadar hangi koşullarda alındığı önemlidir: derinlik, hava, draft, deplasman ve tarih. Sonradan tartışma çıktığında bu kayıtlar konuşur.',
        en: 'The conditions matter as much as the figure itself: depth, weather, draft, displacement and date. When a dispute arises later, it is these records that speak.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['towage', 'crewing', 'marineServices'],
    },
  ],
}
