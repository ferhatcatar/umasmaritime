import type { PageContent } from '../blocks'

export const marineServicesPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Deniz hizmetleri', en: 'Marine services' },
    title: {
      tr: 'Operasyonun durmaması için doğru römorkör, doğru anda',
      en: 'The right tug at the right moment, so the operation does not stop',
    },
    lead: {
      tr: 'Deniz hizmetleri tek bir başlık değildir. Refakat, çekme, deneme testi ve acil müdahale birbirinden farklı hazırlık, ekipman ve karar süresi gerektirir. Her birini ayrı planlıyoruz.',
      en: 'Marine services are not one heading. Escort, towage, trials and emergency response each demand different preparation, equipment and decision time. We plan each one separately.',
    },
    image: 'terminal-aerial',
    meta: [
      { term: { tr: 'Erişim', en: 'Availability' }, value: { tr: '7/24 operasyon', en: '24/7 operations' } },
      { term: { tr: 'Bölge', en: 'Region' }, value: { tr: 'Marmara · Boğazlar · TR', en: 'Marmara · Straits · TR' } },
      { term: { tr: 'Koordinasyon', en: 'Coordination' }, value: { tr: 'Gemi · Liman · Acente', en: 'Vessel · Port · Agency' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: {
        tr: 'Römorkör hizmeti tek bir iş değil, ayrı operasyon tipleridir',
        en: 'Tug work is not one service but a set of distinct operation types',
      },
      body: {
        tr: [
          'Boğazdan geçen bir gemiye verilen refakat ile açık denizde bir mavnanın çekilmesi, aynı başlık altında toplandığında kimse ne alacağını bilmez. Bu yüzden hizmetleri operasyon tipine göre ayırıyoruz.',
          'Her operasyon tipinin kendi hazırlık listesi vardır: gereken çekme gücü, halat donanımı, hava ve akıntı penceresi, kılavuz kaptan koordinasyonu ve liman otoritesi izinleri.',
          'Talep bize ulaştığında değerlendirilen ilk şey aciliyet ve konumdur. Planlı bir refakat geçişi ile seyir kabiliyetini kaybetmiş bir gemi, aynı kuyruğa girmez.',
        ],
        en: [
          'An escort for a vessel transiting a strait and the towing of a barge offshore are not the same job; put them under one heading and nobody knows what they are getting. So we separate services by operation type.',
          'Each type carries its own preparation list: required bollard pull, towline arrangement, weather and current window, pilot coordination and port authority clearances.',
          'When a request reaches us, the first things assessed are urgency and position. A planned escort transit and a vessel that has lost manoeuvrability do not go into the same queue.',
        ],
      },
      photo: 'vessel-with-tug',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Operasyon tipleri', en: 'Operation types' },
      title: { tr: 'Hangi durumda hangi hizmet', en: 'Which service applies to which situation' },
      lead: {
        tr: 'Aşağıdaki ayrım, talebi doğru ekibe ve doğru ekipmana yönlendirmek içindir.',
        en: 'The distinctions below exist to route a request to the right team and the right equipment.',
      },
      columns: 3,
      tone: 'navy',
      items: [
        {
          code: 'ESC',
          title: { tr: 'Refakat', en: 'Escort' },
          body: {
            tr: 'Boğaz ve kanal geçişlerinde dümen veya makine kaybına karşı hazır bekleyen römorkör.',
            en: 'A tug held in readiness during strait and canal transits, against loss of steering or propulsion.',
          },
        },
        {
          code: 'SEA',
          title: { tr: 'Açık Deniz Yedekleme', en: 'Sea Towage' },
          body: {
            tr: 'Mavna, ponton, yüzer ekipman ve kendi gücüyle seyredemeyen gemilerin limanlar arası çekilmesi.',
            en: 'Inter-port tows of barges, pontoons, floating equipment and vessels unable to proceed under their own power.',
          },
        },
        {
          code: 'BPT',
          title: { tr: 'Bollard Pull Testi', en: 'Bollard Pull Test' },
          body: {
            tr: 'Römorkörün statik çekme gücünün sertifikalandırılmaya uygun koşullarda ölçülmesi.',
            en: 'Measuring a tug’s static pulling power under conditions suitable for certification.',
          },
        },
        {
          code: 'TRL',
          title: { tr: 'Gemi Deneme Seferi', en: 'Sea Trials' },
          body: {
            tr: 'Hız, dönüş dairesi, tornistan ve makine denemelerinin planlanması ve yürütülmesi.',
            en: 'Planning and running speed, turning circle, crash-stop and machinery trials.',
          },
        },
        {
          code: 'STB',
          title: { tr: 'Standby & Hazır Bekleme', en: 'Standby & Readiness' },
          body: {
            tr: 'Riskli operasyon, tersane işi veya olumsuz hava beklentisinde sahada hazır römorkör.',
            en: 'A tug on station during high-risk operations, yard work or expected heavy weather.',
          },
        },
        {
          code: 'CRW',
          title: { tr: 'Personel Temini', en: 'Crew Supply' },
          body: {
            tr: 'Römorkör ve hizmet teknelerine belgeli kaptan, makinist ve tayfa temini.',
            en: 'Certificated masters, engineers and ratings supplied to tugs and workboats.',
          },
        },
      ],
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Talep bilgileri', en: 'Request information' },
      title: { tr: 'Talebinizi hızlandıran bilgiler', en: 'Information that speeds up your request' },
      lead: {
        tr: 'Aşağıdakiler ilk temasta paylaşıldığında uygun römorkörün belirlenmesi dakikalar içinde mümkün olur.',
        en: 'When the following is shared at first contact, identifying the right tug becomes a matter of minutes.',
      },
      items: [
        {
          term: { tr: 'Gemi kimliği', en: 'Vessel identity' },
          value: { tr: 'Gemi adı, IMO numarası, bayrak ve tip.', en: 'Vessel name, IMO number, flag and type.' },
        },
        {
          term: { tr: 'Boyutlar', en: 'Dimensions' },
          value: { tr: 'LOA, beam, mevcut draft; GT ve DWT değerleri.', en: 'LOA, beam, current draft; GT and DWT figures.' },
        },
        {
          term: { tr: 'Pozisyon', en: 'Position' },
          value: {
            tr: 'Enlem/boylam veya liman/demir yeri; varsa AIS bağlantısı.',
            en: 'Latitude/longitude or port/anchorage; an AIS link if available.',
          },
        },
        {
          term: { tr: 'Operasyon türü', en: 'Type of operation' },
          value: {
            tr: 'Refakat, çekme, deneme testi, standby veya acil müdahale.',
            en: 'Escort, tow, trial, standby or emergency response.',
          },
        },
        {
          term: { tr: 'Tarih ve süre', en: 'Dates and duration' },
          value: {
            tr: 'Planlanan başlangıç, tahmini süre ve varsa esneklik payı.',
            en: 'Planned start, estimated duration and any flexibility.',
          },
        },
        {
          term: { tr: 'Aciliyet', en: 'Urgency' },
          value: {
            tr: 'Planlı operasyon mu, acil müdahale mi; varsa liman otoritesi bildirimi.',
            en: 'Planned operation or emergency response, and any notification already made to the port authority.',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'callout',
      variant: 'warning',
      title: { tr: 'Acil durumda formu beklemeyin', en: 'In an emergency, do not wait for the form' },
      body: {
        tr: 'Can, mal veya çevre güvenliği söz konusuysa önce telefonla ulaşın; yazılı bilgi sonradan tamamlanabilir. Operasyon hattımız gün ve saat fark etmeksizin açıktır.',
        en: 'Where life, property or the environment is at risk, call first; the written details can follow. Our operations line is open at any hour.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['escortTowage', 'towage', 'trials'],
    },
  ],
}
