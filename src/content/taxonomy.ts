import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'

type L = Record<Locale, string>

/* ==========================================================================
   HIZMETLER
   Konumlandirma: romorkor ile refakat ve yedekleme esas is; deneme testleri,
   personel temini ve acil mudahale tamamlayici hizmetler.
   ========================================================================== */
export type Service = {
  key: PageKey
  no: string
  title: L
  /** Hizmet adi degil, saglanan ticari/operasyonel sonuc */
  promise: L
  summary: L
}

export const services: Service[] = [
  {
    key: 'escortTowage',
    no: '01',
    title: { tr: 'Refakat (Escort)', en: 'Escort Towage' },
    promise: {
      tr: 'Dümen veya makine kaybı ihtimaline karşı, geçiş boyunca bağlanmaya hazır römorkör.',
      en: 'A tug running ready to connect throughout the transit, against loss of steering or propulsion.',
    },
    summary: {
      tr: 'Boğaz ve kanal geçişlerinde, hassas yük taşıyan ve büyük boyutlu gemilerde refakat römorkörü sağlıyoruz. Pozisyon, bağlantı yöntemi ve iletişim planı geçişten önce mutabık kalınır.',
      en: 'We provide escort tugs for strait and canal transits, sensitive cargoes and large-dimension vessels. Position, connection method and the communication plan are agreed before the transit.',
    },
  },
  {
    key: 'towage',
    no: '02',
    title: { tr: 'Yedekleme (Towage)', en: 'Towage Services' },
    promise: {
      tr: 'Kendi gücüyle seyredemeyen her şeyin, emniyetle gideceği yere ulaşması.',
      en: 'Anything that cannot proceed under its own power, delivered safely to where it is going.',
    },
    summary: {
      tr: 'Mavna, ponton, yüzer ekipman ve seyir kabiliyeti kısıtlı gemilerin limanlar arası çekilmesi. Tow survey, halat donanımı, hava penceresi ve rota planı sefer öncesinde hazırlanır.',
      en: 'Inter-port tows of barges, pontoons, floating equipment and vessels with restricted manoeuvrability. Tow survey, towline arrangement, weather window and route plan are prepared before departure.',
    },
  },
  {
    key: 'trials',
    no: '03',
    title: { tr: 'Deneme Testleri', en: 'Trials & Testing' },
    promise: {
      tr: 'Ölçülmemiş performans, kâğıt üzerindeki performanstır.',
      en: 'Unmeasured performance is performance on paper only.',
    },
    summary: {
      tr: 'Römorkörler için bollard pull (statik çekme gücü) testi, gemiler için hız, manevra ve makine deneme seferleri. Test düzeneği, ölçüm ve klas/armatör katılımının koordinasyonu bizde.',
      en: 'Bollard pull tests for tugs and speed, manoeuvring and machinery trials for vessels. Test set-up, measurement and coordination of class and owner attendance are handled by us.',
    },
  },
  {
    key: 'crewing',
    no: '04',
    title: { tr: 'Personel Temini', en: 'Crew Supply' },
    promise: {
      tr: 'Belgesi tam, işi bilen personel — ihtiyaç doğduğu gün.',
      en: 'Fully certificated personnel who know the job — on the day the need arises.',
    },
    summary: {
      tr: 'Römorkör, hizmet teknesi ve saha operasyonları için kaptan, makinist, zabit ve tayfa temini. Belge geçerliliği, STCW uyumu ve vardiya planlaması takip edilir.',
      en: 'Masters, engineers, officers and ratings for tugs, workboats and shore operations. Certificate validity, STCW compliance and shift planning are tracked throughout.',
    },
  },
  {
    key: 'emergency',
    no: '05',
    title: { tr: 'Acil Müdahale', en: 'Emergency Response' },
    promise: {
      tr: 'İlk saatlerde verilen karar, hasarın büyüklüğünü belirler.',
      en: 'What is decided in the first hours determines the scale of the loss.',
    },
    summary: {
      tr: 'Makine arızası, yedeksiz kalma veya seyir kabiliyetinin kaybı durumlarında müdahale, emniyetli bölgeye çekme ve saha koordinasyonu. Talep 7/24 karşılanır.',
      en: 'Response, tow to a place of safety and on-scene coordination in cases of machinery failure, loss of propulsion or loss of manoeuvrability. Requests are answered around the clock.',
    },
  },
]

/* ==========================================================================
   OPERASYON TIPLERI
   Rapor bolum 5: hizmetleri tek paragrafta eritmek yerine operasyon turune
   gore ayirmak. Liman yedekleme ve deniz destegi kapsam disidir.
   ========================================================================== */
export type TowageOp = { code: string; title: L; body: L }

export const towageOperations: TowageOp[] = [
  {
    code: 'ESC',
    title: { tr: 'Refakat', en: 'Escort' },
    body: {
      tr: 'Kısıtlı su yollarında ve hassas yük taşıyan gemilerde, dümen veya makine kaybı ihtimaline karşı hazır bekleyen refakat römorkörü.',
      en: 'A tug held in readiness alongside vessels in restricted waterways or carrying sensitive cargo, against loss of steering or propulsion.',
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
      tr: 'Römorkörün statik çekme gücünün ölçülmesi; sertifikalandırma için düzenek, ölçüm ve sörveyör katılımının organizasyonu.',
      en: 'Measurement of a tug’s static pulling power; set-up, measurement and surveyor attendance organised for certification.',
    },
  },
  {
    code: 'TRL',
    title: { tr: 'Gemi Deneme Seferi', en: 'Sea Trials' },
    body: {
      tr: 'Yeni inşa veya büyük onarım sonrası hız, dönüş dairesi, tornistan ve makine denemelerinin planlanması ve yürütülmesi.',
      en: 'Planning and running speed, turning circle, crash-stop and machinery trials after newbuilding or major repair.',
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
    code: 'CRW',
    title: { tr: 'Personel Temini', en: 'Crew Supply' },
    body: {
      tr: 'Römorkör ve hizmet teknelerine belgeli kaptan, makinist ve tayfa temini; vardiya ve belge takibi dahil.',
      en: 'Certificated masters, engineers and ratings supplied to tugs and workboats, with shift and certificate tracking.',
    },
  },
]

/* ==========================================================================
   OPERASYON BOLGELERI
   TODO: Yalnizca fiilen hizmet verilen bolgeler kalmali.
   ========================================================================== */
export type Area = { key: string; title: L; body: L; ports: string[] }

export const operatingAreas: Area[] = [
  {
    key: 'marmara',
    title: { tr: 'Marmara ve Boğazlar', en: 'Marmara and the Turkish Straits' },
    body: {
      tr: 'İstanbul ve Çanakkale boğazları ile Marmara limanları, refakat ve yedekleme işimizin merkezidir. Trafik yoğunluğu, akıntı rejimi ve geçiş kuralları burada belirleyicidir.',
      en: 'The Istanbul and Çanakkale straits and the Marmara ports are the centre of our escort and towage work. Traffic density, current regime and transit rules govern everything here.',
    },
    ports: ['İstanbul', 'İzmit', 'Gemlik', 'Bandırma', 'Tekirdağ', 'Çanakkale', 'Yalova'],
  },
  {
    key: 'turkiye',
    title: { tr: 'Türkiye Kıyıları', en: 'Turkish Coastline' },
    body: {
      tr: 'Ege, Akdeniz ve Karadeniz kıyısındaki liman ve tersanelerde yedekleme, deneme seferi ve personel temini hizmeti veriyoruz.',
      en: 'We provide towage, trials and crew supply at ports and yards along the Aegean, Mediterranean and Black Sea coasts.',
    },
    ports: ['İzmir / Aliağa', 'Mersin', 'İskenderun', 'Samsun', 'Trabzon', 'Zonguldak', 'Antalya'],
  },
  {
    key: 'blacksea',
    title: { tr: 'Karadeniz', en: 'Black Sea' },
    body: {
      tr: 'Karadeniz havzasındaki uzun mesafe çekme ve refakat işlerinde, mevsimsel hava penceresi ve buz kısıtlarını hesaba katan planlama yapıyoruz.',
      en: 'For long-distance tows and escort work in the Black Sea basin, we plan around seasonal weather windows and ice restrictions.',
    },
    ports: ['Constanta', 'Varna', 'Burgas', 'Novorossiysk', 'Poti', 'Batumi'],
  },
  {
    key: 'mediterranean',
    title: { tr: 'Akdeniz', en: 'Mediterranean' },
    body: {
      tr: 'Doğu Akdeniz hattında proje bazlı çekme operasyonları ve tersane teslim seferleri yürütüyoruz.',
      en: 'On Eastern Mediterranean routes we run project-based tow operations and yard delivery voyages.',
    },
    ports: ['Pire', 'Beyrut', 'İskenderiye', 'Limasol', 'Trieste'],
  },
]

/* ==========================================================================
   KISA ACIKLAMALAR - "Ilgili sayfalar" kartlarinda kullanilir
   ========================================================================== */
export const pageBlurbs: Partial<Record<PageKey, L>> = {
  marineServices: {
    tr: 'Tüm deniz hizmetlerinin operasyon tipine göre ayrılmış özeti.',
    en: 'All marine services, separated by operation type.',
  },
  company: {
    tr: 'Kim olduğumuz, hangi işi hangi disiplinle yürüttüğümüz.',
    en: 'Who we are and the discipline behind each service line.',
  },
  operatingAreas: {
    tr: 'Fiilen faaliyet gösterdiğimiz boğazlar, limanlar ve havzalar.',
    en: 'The straits, ports and basins where we are actually active.',
  },
  operations: {
    tr: 'Gerçek refakat, çekme ve deneme seferlerinden saha kayıtları.',
    en: 'Field records from real escort, tow and trial operations.',
  },
  insights: {
    tr: 'Bollard pull, tow survey ve refakat planlaması üzerine notlar.',
    en: 'Notes on bollard pull, tow survey and escort planning.',
  },
  contact: {
    tr: 'Konuya göre ayrılmış iletişim kanalları ve 7/24 operasyon hattı.',
    en: 'Contact channels split by subject, plus the 24/7 operations line.',
  },
  serviceRequest: {
    tr: 'Operasyon türü, gemi bilgisi ve tarih ile teklif isteyin.',
    en: 'Request a quote with operation type, vessel details and dates.',
  },
  emergencyRequest: {
    tr: 'Gemi, pozisyon ve durum bilgisiyle 7/24 operasyon ekibine ulaşın.',
    en: 'Reach the 24/7 operations desk with vessel, position and condition.',
  },
}

export function blurbFor(key: PageKey, locale: Locale): string | undefined {
  const service = services.find((s) => s.key === key)
  if (service) return service.promise[locale]
  return pageBlurbs[key]?.[locale]
}
