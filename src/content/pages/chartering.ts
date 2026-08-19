import type { PageContent } from '../blocks'

export const charteringPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 01', en: 'Service 01' },
    title: {
      tr: 'Yükünüz için doğru tonajı, doğru koşullarla buluyoruz',
      en: 'We find the right tonnage for your cargo, on terms that hold',
    },
    lead: {
      tr: 'Gemi kiralama bir gemi bulma işi değildir; yükün, limanın, takvimin ve piyasanın aynı anda çözülmesidir. Voyage ve time charter esaslı işlerde bu dört değişkeni birlikte yönetiyoruz.',
      en: 'Chartering is not about finding a ship; it is about solving cargo, port, schedule and market at the same time. On voyage and time charter business we manage all four together.',
    },
    meta: [
      { term: { tr: 'Charter tipleri', en: 'Charter types' }, value: { tr: 'Voyage · Time · CoA', en: 'Voyage · Time · CoA' } },
      { term: { tr: 'Tonaj aralığı', en: 'Tonnage range' }, value: { tr: '1.500 – 63.000 DWT', en: '1,500 – 63,000 DWT' } },
      { term: { tr: 'Bölge', en: 'Region' }, value: { tr: 'TR · Karadeniz · Akdeniz', en: 'TR · Black Sea · Med' } },
    ],
    image: 'bulk-carrier-berth',
  },
  cta: 'charter',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: {
        tr: 'İyi bir fixture, pazarlıktan önce başlar',
        en: 'A good fixture begins before the negotiation',
      },
      body: {
        tr: [
          'Bir charter talebi bize ulaştığında ilk yaptığımız şey gemi aramak değil, yükü okumaktır. Stowage faktörü, yükleme hızı, ambar geometrisi ve liman kısıtları belirlenmeden verilen navlun teklifi, tahmin olmaktan öteye geçmez.',
          'Yük profili netleştikten sonra tonaj araştırmasına geçilir. Pozisyon listeleri, armatör ilişkileri ve segment bazlı piyasa seviyeleri birlikte değerlendirilir; kısa listeye yalnızca teknik olarak uygun ve ticari olarak gerçekçi gemiler alınır.',
          'Pazarlık aşamasında navlun kadar laytime, demuraj/despatch, ödeme koşulları ve charter party maddeleri de belirleyicidir. Ucuz görünen bir navlun, kötü yazılmış bir laytime maddesiyle pahalıya döner.',
        ],
        en: [
          'When a charter enquiry reaches us, the first thing we do is read the cargo, not search for a ship. A freight idea given before stowage factor, loading rate, hold geometry and port restrictions are established is little more than a guess.',
          'Once the cargo profile is clear, the tonnage search begins. Position lists, owner relationships and segment-level market rates are weighed together; only vessels that are technically suitable and commercially realistic reach the shortlist.',
          'In negotiation, laytime, demurrage/despatch, payment terms and charter party clauses matter as much as the freight figure. A rate that looks cheap turns expensive behind a badly drafted laytime clause.',
        ],
      },
      photo: 'bulk-carrier-silos',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Charter tipleri', en: 'Charter types' },
      title: { tr: 'Hangi charter yapısı, hangi durumda', en: 'Which charter structure fits which situation' },
      lead: {
        tr: 'Yükün düzenliliği, riskin kimde kalacağı ve operasyonel kontrol ihtiyacı, yapıyı belirleyen üç sorudur.',
        en: 'Cargo regularity, where the risk should sit and how much operational control you need — these three questions decide the structure.',
      },
      columns: 3,
      items: [
        {
          code: 'VOY',
          title: { tr: 'Voyage Charter', en: 'Voyage Charter' },
          body: {
            tr: 'Tek sefer, ton başına navlun. Seyir riski ve maliyeti armatörde kalır; yük sahibi yükleme/tahliye süresinden sorumludur. Tek partili ve dönemsel yükler için uygundur.',
            en: 'A single voyage at a rate per tonne. Voyage risk and cost stay with the owner; the charterer carries load and discharge time. Suits single-parcel and seasonal cargoes.',
          },
        },
        {
          code: 'TC',
          title: { tr: 'Time Charter', en: 'Time Charter' },
          body: {
            tr: 'Belirli süre için gemi tahsisi, günlük hire üzerinden. Ticari kontrol kiracıdadır; yakıt ve liman masrafları kiracıya geçer. Süreklilik gerektiren programlarda tercih edilir.',
            en: 'The vessel is taken for a period against a daily hire. Commercial control passes to the charterer, along with bunkers and port costs. Preferred where a programme needs continuity.',
          },
        },
        {
          code: 'CoA',
          title: { tr: 'Contract of Affreightment', en: 'Contract of Affreightment' },
          body: {
            tr: 'Belirli dönemde belirli tonajın taşınması taahhüdü; gemi ismi baştan sabit değildir. Düzenli sevkiyat yapan üretici ve tüccarlar için planlama güvenliği sağlar.',
            en: 'A commitment to carry an agreed quantity over a period, without naming vessels up front. Gives planning certainty to producers and traders with regular shipments.',
          },
        },
      ],
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Gemi segmentleri', en: 'Vessel segments' },
      title: { tr: 'Çalıştığımız tonaj aralığı', en: 'The tonnage range we work in' },
      lead: {
        tr: 'Segment seçimi yalnızca miktarla değil; liman derinliği, kreyn ihtiyacı ve tahliye hızıyla birlikte belirlenir.',
        en: 'Segment choice follows not only quantity but port draft, gear requirement and discharge rate.',
      },
      items: [
        {
          term: { tr: 'Coaster · 1.500–6.000 DWT', en: 'Coaster · 1,500–6,000 DWT' },
          value: {
            tr: 'Kısa deniz ve nehir-deniz trafiği, küçük partili yükler, sığ draftlı limanlar. Marmara–Karadeniz ve Ege–Akdeniz hattında yoğun kullanılır.',
            en: 'Short-sea and river-sea trades, small parcels, shallow-draft ports. Heavily used on Marmara–Black Sea and Aegean–Mediterranean routes.',
          },
        },
        {
          term: { tr: 'Handysize · 10.000–35.000 DWT', en: 'Handysize · 10,000–35,000 DWT' },
          value: {
            tr: 'Kreynli yapısıyla altyapısı sınırlı limanlarda esneklik sağlar. Çelik, hububat, gübre ve genel yükün ana segmentidir.',
            en: 'Geared tonnage that gives flexibility at ports with limited infrastructure. The core segment for steel, grain, fertilizer and general cargo.',
          },
        },
        {
          term: { tr: 'Handymax / Supramax · 40.000–63.000 DWT', en: 'Handymax / Supramax · 40,000–63,000 DWT' },
          value: {
            tr: 'Büyük partili dökme yüklerde ton başına maliyeti düşürür; liman draftı ve tahliye kapasitesi önceden doğrulanmalıdır.',
            en: 'Reduces cost per tonne on larger bulk parcels; port draft and discharge capacity must be verified in advance.',
          },
        },
        {
          term: { tr: 'MPP / Heavy Lift · 5.000–20.000 DWT', en: 'MPP / Heavy Lift · 5,000–20,000 DWT' },
          value: {
            tr: 'Gemi vinçleri ve güçlendirilmiş güverte sayesinde ağır ve gabari dışı üniteler için kullanılır. Proje yükünde ana çözümdür.',
            en: 'Ship cranes and strengthened decks make these the answer for heavy and out-of-gauge units. The primary solution in project cargo.',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Süreç', en: 'Process' },
      title: { tr: 'Talepten kapanışa altı adım', en: 'Six steps from enquiry to closing' },
      items: [
        {
          title: { tr: 'Yük ve rota analizi', en: 'Cargo and route analysis' },
          body: {
            tr: 'Yük tipi, miktar, ambalaj, stowage faktörü, yükleme/tahliye limanları, draft kısıtı ve laycan penceresi kayıt altına alınır.',
            en: 'Cargo type, quantity, packing, stowage factor, load and discharge ports, draft restrictions and the laycan window are recorded.',
          },
        },
        {
          title: { tr: 'Piyasa değerlendirmesi', en: 'Market assessment' },
          body: {
            tr: 'İlgili segmentteki güncel navlun seviyeleri, tonaj bolluğu/sıkışıklığı ve bölgesel talep okunur; gerçekçi bir bant belirlenir.',
            en: 'Current freight levels in the relevant segment, tonnage availability and regional demand are read to set a realistic range.',
          },
        },
        {
          title: { tr: 'Tonaj araştırması', en: 'Tonnage search' },
          body: {
            tr: 'Armatör ve operatör ağı üzerinden pozisyonlar toplanır; teknik uygunluk, geçmiş performans ve ticari güvenilirlik üzerinden kısa liste çıkarılır.',
            en: 'Positions are gathered across the owner and operator network; a shortlist is built on technical suitability, past performance and commercial reliability.',
          },
        },
        {
          title: { tr: 'Teklif ve pazarlık', en: 'Offer and negotiation' },
          body: {
            tr: 'Firm offer / counter döngüsü yürütülür. Navlun, laytime, demuraj oranı, ödeme koşulu ve ana charter party maddeleri netleşir.',
            en: 'The firm offer / counter cycle is run. Freight, laytime, demurrage rate, payment terms and the main charter party clauses are settled.',
          },
        },
        {
          title: { tr: 'Sabitleme ve recap', en: 'Fixture and recap' },
          body: {
            tr: 'Mutabakat recap ile yazılı hale gelir; charter party düzenlenir. Bu aşamadan sonra sözlü mutabakat kabul edilmez.',
            en: 'Agreement is put in writing through the recap and the charter party is drawn up. Beyond this point nothing is left verbal.',
          },
        },
        {
          title: { tr: 'Operasyon ve laytime kapanışı', en: 'Operations and laytime closing' },
          body: {
            tr: 'NOR, SOF ve zaman kayıtları takip edilir; laytime hesabı yapılır, demuraj/despatch mutabakatı kapatılır.',
            en: 'NOR, SOF and time records are followed; laytime is calculated and the demurrage/despatch account is closed out.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: {
        tr: 'Rolümüz konusunda net olalım',
        en: 'Let us be clear about our role',
      },
      body: {
        tr: 'Bu hizmet kapsamında aracı ve operasyon koordinatörü olarak hareket ederiz. Gemi sahipliği iddiasında bulunmaz, taşıyan sıfatını üstlenmeyiz. Sorumluluk paylaşımı her işte charter party ve ilgili sözleşmelerle belirlenir.',
        en: 'In this service we act as intermediary and operational coordinator. We do not claim vessel ownership or assume the role of carrier. On every job, the allocation of responsibility is set by the charter party and related contracts.',
      },
    },
    {
      type: 'faq',
      eyebrow: { tr: 'Sık sorulanlar', en: 'Common questions' },
      title: { tr: 'Charter sürecine dair', en: 'On the chartering process' },
      items: [
        {
          q: { tr: 'Teklif almak için hangi bilgiler gerekiyor?', en: 'What information do you need to quote?' },
          a: {
            tr: 'Asgari olarak yük tipi, miktar, yükleme ve tahliye limanı ile laycan penceresi. Ambalaj biçimi, ölçüler ve varsa özel elleçleme gereksinimleri süreci hızlandırır.',
            en: 'At minimum: cargo type, quantity, load and discharge ports and the laycan window. Packing, dimensions and any special handling requirements speed the process considerably.',
          },
        },
        {
          q: { tr: 'Ne kadar sürede dönüş yapıyorsunuz?', en: 'How quickly do you respond?' },
          a: {
            tr: 'Talep alındıktan sonra ilk değerlendirme aynı iş günü içinde iletilir. Tonaj alternatifleri, segment ve bölgedeki gemi bulunabilirliğine bağlı olarak genellikle 24–48 saat içinde sunulur.',
            en: 'A first assessment is sent the same working day. Tonnage alternatives usually follow within 24–48 hours, depending on vessel availability in the segment and region.',
          },
        },
        {
          q: { tr: 'Küçük partili yükler için de çalışıyor musunuz?', en: 'Do you handle small parcels?' },
          a: {
            tr: 'Evet. Coaster segmentinde 1.500 DWT’tan başlayan tonajlarla kısa deniz taşımacılığı yapıyoruz. Parti büyüklüğü tek başına belirleyici değildir; rota ve liman uygunluğu da değerlendirilir.',
            en: 'Yes. We work short-sea trades in the coaster segment from around 1,500 DWT upwards. Parcel size alone is not decisive; route and port suitability are assessed alongside it.',
          },
        },
        {
          q: { tr: 'Demuraj riski nasıl yönetiliyor?', en: 'How is demurrage risk managed?' },
          a: {
            tr: 'Laytime maddesi sabitleme öncesinde açıkça müzakere edilir; yükleme/tahliye hızı, NOR verilme koşulu ve istisnalar netleştirilir. Operasyon sırasında zaman kayıtları düzenli tutulur, hesap sefer bitiminde beklemeye bırakılmaz.',
            en: 'The laytime clause is negotiated explicitly before fixing: load and discharge rates, the conditions for tendering NOR and the exceptions. During the operation, time records are kept continuously so the account is not left open after the voyage.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'grain-hold-loading',
      height: 'short',
      caption: {
        tr: 'Yükleme sırasında ambar takibi — hız, trim ve draft kontrolü aynı anda yürür.',
        en: 'Watching the hold during loading — rate, trim and draft are controlled together.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['shipbroking', 'projectCargo', 'cargoes'],
    },
  ],
}
