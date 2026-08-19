import type { PageContent } from '../blocks'

export const towagePage: PageContent = {
  hero: {
    eyebrow: { tr: 'Deniz hizmetleri', en: 'Marine services' },
    title: {
      tr: 'Yedekleme hizmetleri — limanda ve açık denizde',
      en: 'Towage services — in harbour and at sea',
    },
    lead: {
      tr: 'Rıhtım manevrasından limanlar arası çekmeye kadar yedekleme operasyonlarını planlıyor, römorkör tedarikini ve saha koordinasyonunu üstleniyoruz.',
      en: 'From berthing manoeuvres to inter-port tows, we plan towage operations, source the tugs and take on the on-scene coordination.',
    },
    meta: [
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Harbour · Sea towage', en: 'Harbour · Sea towage' } },
      { term: { tr: 'Erişim', en: 'Availability' }, value: { tr: '7/24', en: '24/7' } },
    ],
    image: 'vessel-with-tug',
  },
  cta: 'assistance',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Liman yedekleme', en: 'Harbour towage' },
      title: { tr: 'Manevranın kalitesi, dakikaların kalitesidir', en: 'The quality of a manoeuvre is the quality of its minutes' },
      body: {
        tr: [
          'Liman yedeklemede iş, römorkörün rıhtıma gelmesiyle değil; kılavuz kaptan, gemi kaptanı ve römorkör arasındaki plan birliğiyle başlar. Rüzgâr, akıntı, draft ve rıhtım geometrisi manevra öncesinde konuşulur.',
          'Yanaşma ve ayrılma operasyonlarında römorkör sayısı ve çekme gücü, geminin boyutuna ve o günkü hava koşuluna göre belirlenir. Fazla römorkör maliyet, eksik römorkör risktir.',
          'Terminal yaklaşmalarında ve dar su yollarında ise pozisyon kontrolü öne çıkar; burada asıl beklenen şey güç değil, hassasiyettir.',
        ],
        en: [
          'In harbour towage the job starts not when the tug arrives at the berth but when pilot, master and tug share one plan. Wind, current, draft and berth geometry are discussed before the manoeuvre.',
          'For berthing and unberthing, the number of tugs and required bollard pull follow vessel size and the weather on the day. Too many tugs is cost; too few is risk.',
          'On terminal approaches and in narrow waterways, position control matters most; what is required there is precision rather than power.',
        ],
      },
      photo: 'container-berth',
    },
    {
      type: 'prose',
      eyebrow: { tr: 'Açık deniz yedekleme', en: 'Sea towage' },
      title: { tr: 'Limanlar arası çekme, bir seferdir', en: 'An inter-port tow is a voyage in its own right' },
      body: {
        tr: [
          'Mavna, ponton, yüzer vinç, kızaklanmış ünite ya da kendi gücüyle seyredemeyen bir gemi çekilirken yapılan iş bir manevra değil, bir seferdir: rota planı, hava penceresi, halat donanımı ve acil durum senaryosu gerektirir.',
          'Çekme öncesinde tow survey yapılır; bağlantı noktaları, halat/zincir donanımı ve yedek ekipman kontrol edilir. Uzun mesafeli çekmelerde sigorta ve warranty surveyor onayı süreç parçasıdır.',
          'Sefer boyunca pozisyon ve hava takibi sürdürülür; kötüleşen koşulda sığınma limanı alternatifleri önceden belirlenmiş olur.',
        ],
        en: [
          'Towing a barge, pontoon, floating crane, skidded unit or a vessel unable to proceed under her own power is not a manoeuvre but a voyage: it needs a route plan, a weather window, a towline arrangement and a contingency scenario.',
          'A tow survey is carried out beforehand; connection points, towline and chain arrangement and spare equipment are checked. On longer tows, insurance and warranty surveyor approval form part of the process.',
          'Position and weather are monitored throughout, with ports of refuge identified in advance should conditions deteriorate.',
        ],
      },
      photoSide: 'left',
      photo: 'barge-tow',
      tone: 'muted',
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Planlama girdileri', en: 'Planning inputs' },
      title: { tr: 'Yedekleme planında belirleyici olanlar', en: 'What governs a towage plan' },
      items: [
        {
          term: { tr: 'Bollard pull', en: 'Bollard pull' },
          value: {
            tr: 'Gereken çekme gücü; gemi büyüklüğü, yüzey alanı, hava ve akıntıya göre hesaplanır.',
            en: 'The pull required, calculated from vessel size, exposed area, weather and current.',
          },
        },
        {
          term: { tr: 'Hava penceresi', en: 'Weather window' },
          value: {
            tr: 'Rüzgâr, dalga yüksekliği ve görüş; açık deniz çekmelerinde sefer başlangıcını belirler.',
            en: 'Wind, sea state and visibility; on sea tows this decides when the voyage starts.',
          },
        },
        {
          term: { tr: 'Halat donanımı', en: 'Towline arrangement' },
          value: {
            tr: 'Ana halat, yedek halat, zincir ve bağlantı noktalarının dayanımı; tow survey ile doğrulanır.',
            en: 'Main line, emergency line, chain and the strength of connection points, verified by tow survey.',
          },
        },
        {
          term: { tr: 'İzinler', en: 'Clearances' },
          value: {
            tr: 'Liman otoritesi bildirimi, kılavuzluk zorunluluğu ve geçiş izinleri.',
            en: 'Port authority notification, compulsory pilotage and transit permissions.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'port-night',
      height: 'short',
      caption: {
        tr: 'Gece operasyonu — liman yedeklemede saat farketmez, hazırlık aynı kalır.',
        en: 'Night operation — in harbour towage the hour changes nothing; the preparation stays the same.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['marineServices', 'escortTowage', 'salvage'],
    },
  ],
}
