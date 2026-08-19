import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'

type L = Record<Locale, string>

/* ==========================================================================
   HIZMETLER - Rapor bolum 7 ve 9/02
   ========================================================================== */
export type Service = {
  key: PageKey
  no: string
  title: L
  /** Rapor bolum 7: "gemi kiraliyoruz" degil, ticari sonuc dili */
  promise: L
  summary: L
}

export const services: Service[] = [
  {
    key: 'chartering',
    no: '01',
    title: { tr: 'Gemi Kiralama', en: 'Ship Chartering' },
    promise: {
      tr: 'Yükünüz için doğru tonaj, uygun rota ve piyasa koşullarına oturan bir anlaşma.',
      en: 'The right tonnage, a workable route and a fixture that stands up to market conditions.',
    },
    summary: {
      tr: 'Voyage ve time charter esaslı kiralamalarda yük profilinizi, laycan penceresini ve liman kısıtlarını birlikte değerlendirir; uygun gemiyi bulup sabitleme sürecini sonuna kadar yönetiriz.',
      en: 'On voyage and time charter business we read your cargo profile, laycan window and port restrictions together, then find suitable tonnage and carry the fixture through to completion.',
    },
  },
  {
    key: 'shipbroking',
    no: '02',
    title: { tr: 'Gemi Brokerliği', en: 'Ship Brokerage' },
    promise: {
      tr: 'Yük sahibi ile armatör arasındaki kritik bağlantı — pazarlıkta ve sabitleme sonrasında.',
      en: 'The critical link between charterer and shipowner — through negotiation and beyond the fixture.',
    },
    summary: {
      tr: 'Coaster’dan supramax’a uzanan tonaj yelpazesinde yük-gemi eşleştirme, pazarlık, recap ve post-fixture takibi yürütürüz. Piyasa okuması olmadan kurulan bağlantı, iyi bir anlaşma değildir.',
      en: 'From coasters to supramaxes we handle cargo–vessel matching, negotiation, recap and post-fixture follow-up. A connection made without reading the market is not a good deal.',
    },
  },
  {
    key: 'projectCargo',
    no: '03',
    title: { tr: 'Proje Yükü', en: 'Project Cargo' },
    promise: {
      tr: 'Standart dışı yükün fabrika çıkışından teslim noktasına kadar tek elden planlanması.',
      en: 'Out-of-gauge cargo planned end to end, from works gate to final delivery point.',
    },
    summary: {
      tr: 'Ağır ve gabari dışı yüklerde gemi seçimi, yükleme yöntemi, elleçleme ekipmanı, liman uygunluğu ve kara bacağı bağlantılarını birlikte kurgular; adımlar arasındaki koordinasyonu üstleniriz.',
      en: 'For heavy-lift and out-of-gauge cargo we build vessel selection, loading method, handling equipment, port suitability and the inland leg as one plan, and own the coordination between steps.',
    },
  },
  {
    key: 'marineServices',
    no: '04',
    title: { tr: 'Deniz Hizmetleri', en: 'Marine Services' },
    promise: {
      tr: 'Operasyonun durmaması için doğru römorkör, doğru anda, doğru yerde.',
      en: 'The right tug, at the right moment, in the right place — so the operation never stops.',
    },
    summary: {
      tr: 'Liman yedekleme, açık deniz yedekleme, refakat, manevra desteği ve standby hizmetlerini operasyon tipine göre ayrı ayrı planlar; gemi, liman ve acente arasındaki iletişimi tek noktadan yürütürüz.',
      en: 'Harbour towage, sea towage, escort, manoeuvring support and standby are planned separately by operation type, with vessel, port and agency communication run from a single point.',
    },
  },
  {
    key: 'salvage',
    no: '05',
    title: { tr: 'Kurtarma & Acil Müdahale', en: 'Salvage & Emergency Response' },
    promise: {
      tr: 'İlk saatlerde verilen karar, hasarın büyüklüğünü belirler.',
      en: 'What is decided in the first hours determines the scale of the loss.',
    },
    summary: {
      tr: 'Karaya oturma, makine arızası, yedeksiz kalma ve benzeri durumlarda durum değerlendirmesi, kaynak yönlendirme ve saha koordinasyonu sağlarız. Talep 7/24 karşılanır.',
      en: 'For grounding, machinery failure, loss of propulsion and similar situations we provide assessment, resource mobilisation and on-scene coordination. Requests are answered around the clock.',
    },
  },
]

/* ==========================================================================
   TOWAGE ALT HIZMETLERI - Rapor bolum 5 (Svitzer / Multraship dersi)
   "Tek paragrafta eritmek yerine operasyon turune gore ayirmak"
   ========================================================================== */
export type TowageOp = { code: string; title: L; body: L }

export const towageOperations: TowageOp[] = [
  {
    code: 'HBR',
    title: { tr: 'Liman Yedekleme', en: 'Harbour Towage' },
    body: {
      tr: 'Rıhtıma yanaşma ve rıhtımdan ayrılma manevralarında, dar su yollarında ve terminal yaklaşmalarında römorkör desteği.',
      en: 'Tug support for berthing and unberthing, confined waterways and terminal approaches.',
    },
  },
  {
    code: 'SEA',
    title: { tr: 'Açık Deniz Yedekleme', en: 'Sea Towage' },
    body: {
      tr: 'Yüzer ekipman, mavna, ponton, kızaklanmış ünite ve kendi gücüyle seyredemeyen gemilerin limanlar arası çekilmesi.',
      en: 'Inter-port tows of floating equipment, barges, pontoons, skidded units and vessels unable to proceed under their own power.',
    },
  },
  {
    code: 'ESC',
    title: { tr: 'Refakat (Escort)', en: 'Escort Towage' },
    body: {
      tr: 'Kısıtlı su yollarında ve hassas yük taşıyan gemilerde, dümen veya makine kaybı ihtimaline karşı hazır bekleyen refakat römorkörü.',
      en: 'A tug held in readiness alongside vessels in restricted waterways or carrying sensitive cargo, against loss of steering or propulsion.',
    },
  },
  {
    code: 'MAN',
    title: { tr: 'Manevra Desteği', en: 'Manoeuvring Support' },
    body: {
      tr: 'Şamandıra bağlama, tornistan manevrası, döndürme ve yanaştırma operasyonlarında ek itki ve pozisyon kontrolü.',
      en: 'Additional thrust and position control for buoy mooring, turning, swinging and berthing operations.',
    },
  },
  {
    code: 'STB',
    title: { tr: 'Standby & Hazır Bekleme', en: 'Standby & Readiness' },
    body: {
      tr: 'Riskli yükleme, tersane işi, bakım penceresi veya hava koşulu beklentisinde sahada hazır römorkör bulundurma.',
      en: 'Keeping a tug on station during high-risk loading, yard work, maintenance windows or expected weather.',
    },
  },
  {
    code: 'AST',
    title: { tr: 'Deniz Desteği', en: 'Marine Assistance' },
    body: {
      tr: 'Makine arızası, yedeksiz kalma veya seyir kabiliyetinin kısıtlandığı durumlarda acil müdahale ve emniyetli bölgeye çekme.',
      en: 'Immediate response and tow to a place of safety in cases of machinery failure, loss of propulsion or restricted manoeuvrability.',
    },
  },
]

/* ==========================================================================
   YUKLER - Rapor bolum 8 (CARGOES) ve 12 (yuk bazli SEO)
   ========================================================================== */
export type Cargo = { key: string; title: L; note: L }

export const cargoes: Cargo[] = [
  {
    key: 'steel',
    title: { tr: 'Çelik Ürünleri', en: 'Steel Products' },
    note: {
      tr: 'Rulo, slab, kütük, profil, boru ve inşaat demiri; istifleme ve bağlama planı kritik.',
      en: 'Coils, slabs, billets, sections, pipes and rebar; stowage and lashing planning is critical.',
    },
  },
  {
    key: 'grain',
    title: { tr: 'Hububat', en: 'Grain' },
    note: {
      tr: 'Buğday, mısır, arpa ve yağlı tohum; ambar temizliği ve tahıl sertifikası gerektirir.',
      en: 'Wheat, corn, barley and oilseeds; requires hold cleanliness and grain certification.',
    },
  },
  {
    key: 'fertilizer',
    title: { tr: 'Gübre', en: 'Fertilizer' },
    note: {
      tr: 'Üre, DAP, AN ve karışımlar; nem kontrolü ve önceki yük uyumu belirleyici.',
      en: 'Urea, DAP, AN and blends; moisture control and previous-cargo compatibility are decisive.',
    },
  },
  {
    key: 'coal',
    title: { tr: 'Kömür', en: 'Coal' },
    note: {
      tr: 'Termik ve metalurjik kömür; IMSBC kapsamında kendiliğinden ısınma takibi.',
      en: 'Thermal and metallurgical coal; self-heating monitored under the IMSBC Code.',
    },
  },
  {
    key: 'minerals',
    title: { tr: 'Mineraller & Cevher', en: 'Minerals & Ores' },
    note: {
      tr: 'Krom, feldspat, boksit, mermer blok ve konsantreler; TML ve nem limiti takibi.',
      en: 'Chrome, feldspar, bauxite, marble blocks and concentrates; TML and moisture limits monitored.',
    },
  },
  {
    key: 'cement',
    title: { tr: 'Çimento & Klinker', en: 'Cement & Clinker' },
    note: {
      tr: 'Dökme ve torbalı sevkiyat; yükleme hızı ve ambar hazırlığı planlanır.',
      en: 'Bulk and bagged shipments; loading rate and hold preparation planned in advance.',
    },
  },
  {
    key: 'machinery',
    title: { tr: 'Makine & Ekipman', en: 'Machinery & Equipment' },
    note: {
      tr: 'Üretim hattı, jeneratör, trafo ve endüstriyel üniteler; sabitleme hesabı gerektirir.',
      en: 'Production lines, generators, transformers and industrial units; requires securing calculations.',
    },
  },
  {
    key: 'breakbulk',
    title: { tr: 'Parça Yük / Kırkambar', en: 'Breakbulk / General Cargo' },
    note: {
      tr: 'Kereste, paletli mal, big-bag ve karışık genel yük partileri.',
      en: 'Timber, palletised goods, big bags and mixed general cargo parcels.',
    },
  },
  {
    key: 'project',
    title: { tr: 'Proje & Ağır Yük', en: 'Project & Heavy Lift' },
    note: {
      tr: 'RES kanadı, kule, kazan, kren ve gabari dışı üniteler; ro-ro veya ağır vinç çözümü.',
      en: 'Wind blades, towers, boilers, cranes and out-of-gauge units; ro-ro or heavy-crane solutions.',
    },
  },
]

/* ==========================================================================
   OPERASYON BOLGELERI - Rapor bolum 8
   TODO: Yalnizca fiilen hizmet verilen bolgeler kalmali.
   ========================================================================== */
export type Area = { key: string; title: L; body: L; ports: string[] }

export const operatingAreas: Area[] = [
  {
    key: 'turkiye',
    title: { tr: 'Türkiye', en: 'Türkiye' },
    body: {
      tr: 'Marmara, Ege, Akdeniz ve Karadeniz kıyısındaki ana yükleme ve tahliye limanlarında yerleşik acente ve römorkör ağıyla çalışıyoruz.',
      en: 'We work through an established agency and tug network across the main load and discharge ports of the Marmara, Aegean, Mediterranean and Black Sea coasts.',
    },
    ports: ['İstanbul', 'İzmit', 'Gemlik', 'Bandırma', 'İzmir / Aliağa', 'Mersin', 'İskenderun', 'Samsun', 'Trabzon'],
  },
  {
    key: 'blacksea',
    title: { tr: 'Karadeniz', en: 'Black Sea' },
    body: {
      tr: 'Hububat, çelik ve gübre trafiğinin yoğun olduğu Karadeniz havzasında sezonluk tonaj sıkışmasını ve buz/hava kısıtlarını hesaba katan planlama yapıyoruz.',
      en: 'In the Black Sea basin — dominated by grain, steel and fertilizer flows — we plan around seasonal tonnage tightness and ice or weather restrictions.',
    },
    ports: ['Constanta', 'Varna', 'Burgas', 'Odesa', 'Novorossiysk', 'Poti', 'Batumi'],
  },
  {
    key: 'mediterranean',
    title: { tr: 'Akdeniz', en: 'Mediterranean' },
    body: {
      tr: 'Doğu ve Batı Akdeniz arasındaki kısa deniz taşımacılığında coaster ve handysize segmentinde düzenli iş görüyoruz.',
      en: 'We are regularly active in the coaster and handysize segments on short-sea trades between the Eastern and Western Mediterranean.',
    },
    ports: ['Pire', 'Beyrut', 'İskenderiye', 'Cezayir', 'Valencia', 'Cenova', 'Trieste'],
  },
  {
    key: 'global',
    title: { tr: 'Küresel Pazarlar', en: 'Global Markets' },
    body: {
      tr: 'Kuzey Avrupa, Batı Afrika, Körfez ve Uzak Doğu bağlantılı işlerde muhabir broker ağımız üzerinden tonaj ve yük eşleştirmesi yapıyoruz.',
      en: 'On business linked to North Europe, West Africa, the Gulf and the Far East we match tonnage and cargo through our correspondent broker network.',
    },
    ports: ['Rotterdam', 'Antwerp', 'Jebel Ali', 'Lagos', 'Singapore', 'Şanghay'],
  },
]

/* ==========================================================================
   GEMI TIPLERI - chartering ve brokerlik sayfalarinda kullanilir
   ========================================================================== */
export const vesselTypes: { name: string; dwt: string; use: L }[] = [
  {
    name: 'Coaster',
    dwt: '1.500 – 6.000 DWT',
    use: {
      tr: 'Kısa deniz, nehir-deniz ve küçük parti yükler',
      en: 'Short-sea, river-sea and small parcel cargoes',
    },
  },
  {
    name: 'Handysize',
    dwt: '10.000 – 35.000 DWT',
    use: {
      tr: 'Çelik, hububat, gübre ve genel yük; kreynli esneklik',
      en: 'Steel, grain, fertilizer and general cargo; geared flexibility',
    },
  },
  {
    name: 'Handymax / Supramax',
    dwt: '40.000 – 63.000 DWT',
    use: {
      tr: 'Orta ölçekli dökme yük ve kreynli tonaj gerektiren limanlar',
      en: 'Mid-size bulk trades and ports requiring geared tonnage',
    },
  },
  {
    name: 'MPP / Heavy Lift',
    dwt: '5.000 – 20.000 DWT',
    use: {
      tr: 'Proje yükü, ağır ünite ve gabari dışı parçalar',
      en: 'Project cargo, heavy units and out-of-gauge pieces',
    },
  },
]

/* ==========================================================================
   KISA ACIKLAMALAR - "Ilgili sayfalar" kartlarinda kullanilir.
   Hizmet sayfalari icin services[].promise, digerleri icin buradaki metin.
   ========================================================================== */
export const pageBlurbs: Partial<Record<PageKey, L>> = {
  towage: {
    tr: 'Liman ve açık deniz yedekleme operasyonlarının planlanması ve saha koordinasyonu.',
    en: 'Planning and on-scene coordination of harbour and ocean towage operations.',
  },
  escortTowage: {
    tr: 'Kısıtlı su yollarında dümen veya makine kaybına karşı hazır bekleyen refakat römorkörü.',
    en: 'An escort tug held in readiness against loss of steering or propulsion in restricted waters.',
  },
  company: {
    tr: 'Kim olduğumuz, hangi işi hangi disiplinle yürüttüğümüz.',
    en: 'Who we are and the discipline behind each service line.',
  },
  cargoes: {
    tr: 'Taşıdığımız yük tipleri ve her birinin getirdiği teknik gereklilikler.',
    en: 'The cargoes we handle and the technical requirements each one brings.',
  },
  operatingAreas: {
    tr: 'Fiilen faaliyet gösterdiğimiz limanlar ve havzalar.',
    en: 'The ports and basins where we are actually active.',
  },
  operations: {
    tr: 'Gerçek seferlerden, yedeklemelerden ve proje sevkiyatlarından saha kayıtları.',
    en: 'Field records from real voyages, tows and project shipments.',
  },
  insights: {
    tr: 'Charter party, laytime ve yük mevzuatı üzerine uygulamaya dönük notlar.',
    en: 'Practical notes on charter party, laytime and cargo regulation.',
  },
  contact: {
    tr: 'Konuya göre ayrılmış iletişim kanalları ve 7/24 operasyon hattı.',
    en: 'Contact channels split by subject, plus the 24/7 operations line.',
  },
  requestCharter: {
    tr: 'Yük, liman ve laycan bilgisiyle nitelikli bir talep gönderin.',
    en: 'Send a qualified request with cargo, ports and laycan.',
  },
  marineAssistance: {
    tr: 'Gemi, pozisyon ve durum bilgisiyle 7/24 operasyon ekibine ulaşın.',
    en: 'Reach the 24/7 operations desk with vessel, position and condition.',
  },
}

/** Ilgili sayfa kartlari icin tek noktadan aciklama cozumleme. */
export function blurbFor(key: PageKey, locale: Locale): string | undefined {
  const service = services.find((s) => s.key === key)
  if (service) return service.promise[locale]
  return pageBlurbs[key]?.[locale]
}
