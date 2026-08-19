import type { PageContent } from '../blocks'

export const marineServicesPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 04', en: 'Service 04' },
    title: {
      tr: 'Operasyonun durmaması için doğru römorkör, doğru anda',
      en: 'The right tug at the right moment, so the operation does not stop',
    },
    lead: {
      tr: 'Deniz hizmetleri tek bir başlık değildir. Liman manevrası, limanlar arası çekme, refakat ve acil müdahale birbirinden farklı hazırlık, ekipman ve karar süresi gerektirir. Her birini ayrı planlıyoruz.',
      en: 'Marine services are not one heading. A harbour manoeuvre, an inter-port tow, an escort and an emergency response each demand different preparation, equipment and decision time. We plan each one separately.',
    },
    meta: [
      { term: { tr: 'Erişim', en: 'Availability' }, value: { tr: '7/24 operasyon', en: '24/7 operations' } },
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Liman · Açık deniz', en: 'Harbour · Offshore' } },
      { term: { tr: 'Koordinasyon', en: 'Coordination' }, value: { tr: 'Gemi · Liman · Acente', en: 'Vessel · Port · Agency' } },
    ],
    image: 'assistance-at-sea',
  },
  cta: 'assistance',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: {
        tr: 'Yedekleme bir hizmet değil, birbirinden ayrı operasyon tipleridir',
        en: 'Towage is not one service but a set of distinct operation types',
      },
      body: {
        tr: [
          'Rıhtıma yanaşan bir gemiye verilen destek ile açık denizde makinesi duran bir gemiye yapılan müdahale, aynı başlık altında toplandığında kimse ne alacağını bilmez. Bu yüzden hizmetleri operasyon tipine göre ayırıyoruz.',
          'Her operasyon tipinin kendi hazırlık listesi vardır: römorkör çekme gücü (bollard pull), halat donanımı, hava ve akıntı penceresi, kılavuz kaptan koordinasyonu ve liman otoritesi izinleri.',
          'Talep bize ulaştığında değerlendirilen ilk şey aciliyet ve konumdur. Planlı bir manevra ile seyir kabiliyetini kaybetmiş bir gemi, aynı kuyruğa girmez.',
        ],
        en: [
          'Support given to a vessel coming alongside and a response to a ship with a dead engine offshore are not the same job; put them under one heading and nobody knows what they are getting. So we separate services by operation type.',
          'Each type carries its own preparation list: bollard pull, towline arrangement, weather and current window, pilot coordination and port authority clearances.',
          'When a request reaches us, the first things assessed are urgency and position. A planned manoeuvre and a vessel that has lost manoeuvrability do not go into the same queue.',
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
          code: 'HBR',
          title: { tr: 'Liman Yedekleme', en: 'Harbour Towage' },
          body: {
            tr: 'Rıhtıma yanaşma ve ayrılma, tornistan manevrası, dar su yolu ve terminal yaklaşmalarında römorkör desteği.',
            en: 'Berthing and unberthing, swinging manoeuvres, confined waterways and terminal approaches.',
          },
        },
        {
          code: 'SEA',
          title: { tr: 'Açık Deniz Yedekleme', en: 'Sea Towage' },
          body: {
            tr: 'Mavna, ponton, yüzer ekipman ve kendi gücüyle seyredemeyen gemilerin limanlar arası çekilmesi; hava penceresi planlaması dahil.',
            en: 'Inter-port tows of barges, pontoons, floating equipment and vessels unable to proceed under their own power, including weather-window planning.',
          },
        },
        {
          code: 'ESC',
          title: { tr: 'Refakat (Escort)', en: 'Escort Towage' },
          body: {
            tr: 'Boğaz ve kanal geçişlerinde, hassas yük taşıyan gemilerde dümen veya makine kaybına karşı hazır bekleyen römorkör.',
            en: 'A tug held in readiness during strait and canal transits and for sensitive cargoes, against loss of steering or propulsion.',
          },
        },
        {
          code: 'MAN',
          title: { tr: 'Manevra Desteği', en: 'Manoeuvring Support' },
          body: {
            tr: 'Şamandıra bağlama, döndürme ve hassas yanaştırma operasyonlarında ek itki ve pozisyon kontrolü.',
            en: 'Additional thrust and position control for buoy mooring, turning and precision berthing.',
          },
        },
        {
          code: 'STB',
          title: { tr: 'Standby & Hazır Bekleme', en: 'Standby & Readiness' },
          body: {
            tr: 'Riskli yükleme, tersane işi, bakım penceresi veya olumsuz hava beklentisinde sahada hazır römorkör bulundurma.',
            en: 'Keeping a tug on station during high-risk loading, yard work, maintenance windows or expected heavy weather.',
          },
        },
        {
          code: 'AST',
          title: { tr: 'Deniz Desteği', en: 'Marine Assistance' },
          body: {
            tr: 'Makine arızası, yedeksiz kalma veya seyir kabiliyetinin kısıtlandığı durumlarda müdahale ve emniyetli bölgeye çekme.',
            en: 'Response and tow to a place of safety in cases of machinery failure, loss of propulsion or restricted manoeuvrability.',
          },
        },
      ],
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Talep bilgileri', en: 'Request information' },
      title: { tr: 'Talebinizi hızlandıran bilgiler', en: 'Information that speeds up your request' },
      lead: {
        tr: 'Aşağıdaki bilgiler ilk temasta paylaşıldığında, uygun römorkörün belirlenmesi dakikalar içinde mümkün olur.',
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
          term: { tr: 'Mevcut durum', en: 'Current condition' },
          value: {
            tr: 'Makine ve dümen durumu, su alma veya yatıklık, mürettebat durumu, çevresel risk.',
            en: 'Engine and steering status, ingress or list, crew status, environmental risk.',
          },
        },
        {
          term: { tr: 'Hedef', en: 'Intended destination' },
          value: { tr: 'Çekilmesi istenen liman, tersane veya emniyetli demir yeri.', en: 'The port, yard or safe anchorage the vessel is to be taken to.' },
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
      type: 'photoband',
      image: 'barge-tow',
      height: 'short',
      caption: {
        tr: 'Yüzer ekipmanın çekilmesi — hava penceresi ve halat donanımı sefer öncesinde planlanır.',
        en: 'Towing floating equipment — weather window and towline arrangement are planned before departure.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['towage', 'escortTowage', 'salvage'],
    },
  ],
}
