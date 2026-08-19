import type { Locale } from '../site'

type L = Record<Locale, string>

/**
 * ANA SAYFA METINLERI - Rapor bolum 9 (Ana Sayfa Kurgusu)
 * 01 HERO / 02 WHAT WE DO / 03 COVERAGE / 04 CARGOES / 05 CHARTERING
 * 06 MARINE SERVICES / 07 WHY US / 08 OPERATIONS / 09 REQUEST
 */
export const home = {
  hero: {
    eyebrow: {
      tr: 'Türkiye · Karadeniz · Akdeniz · Küresel',
      en: 'Türkiye · Black Sea · Mediterranean · Global',
    } as L,
    /** Rapor: 10 saniyede "ne yapiyoruz, nerede, hangi yuk/gemi tipleri, nasil ulasilir" */
    title: {
      tr: 'Yükü, gemiyi ve denizcilik bilgisini bir araya getiriyoruz.',
      en: 'We bring cargo, vessels and maritime expertise together.',
    } as L,
    lead: {
      tr: 'Gemi kiralama, brokerlik, proje yükü ve deniz destek hizmetlerini tek operasyon masasından yürütüyoruz. Türk limanlarında yerleşik, Karadeniz ve Akdeniz’de aktif, küresel pazarlarda bağlantılıyız.',
      en: 'Chartering, brokerage, project cargo and marine support run from a single operations desk. Established in Turkish ports, active across the Black Sea and Mediterranean, connected to global markets.',
    } as L,
  },

  whatWeDo: {
    eyebrow: { tr: 'Ne yapıyoruz', en: 'What we do' } as L,
    title: {
      tr: 'Beş hizmet hattı, tek operasyon disiplini',
      en: 'Five service lines, one operating discipline',
    } as L,
    lead: {
      tr: 'Her hizmet hattının kendi teknik gereklilikleri var; ancak hepsi aynı takip, raporlama ve iletişim standardıyla yürütülüyor.',
      en: 'Each line has its own technical requirements, yet all are run to the same standard of follow-up, reporting and communication.',
    } as L,
  },

  coverage: {
    eyebrow: { tr: 'Operasyon bölgeleri', en: 'Coverage' } as L,
    title: {
      tr: 'Bulunduğumuz limanlar, bildiğimiz sular',
      en: 'The ports we sit in, the waters we know',
    } as L,
    lead: {
      tr: 'Bölge bilgisi, tarifedeki mesafeden fazlasıdır: liman kısıtları, mevsimsel tonaj sıkışması, acente ilişkileri ve hava penceresi. Faaliyet gösterdiğimiz her bölgede bunları biliyoruz.',
      en: 'Regional knowledge is more than distance on a schedule: port restrictions, seasonal tonnage tightness, agency relationships and weather windows. We know these in every area we work.',
    } as L,
  },

  cargoes: {
    eyebrow: { tr: 'Yükler', en: 'Cargoes' } as L,
    title: {
      tr: 'Taşıdığımız yükler ve her birinin kendi kuralı',
      en: 'The cargoes we handle — and the rules each one brings',
    } as L,
    lead: {
      tr: 'Çelik rulonun bağlanması ile hububat ambarının hazırlanması aynı iş değildir. Yükü tanımadan gemi bulmak, sorunu ilerideki bir limana ertelemektir.',
      en: 'Securing steel coils and preparing a hold for grain are not the same job. Finding a vessel without understanding the cargo only defers the problem to a later port.',
    } as L,
  },

  chartering: {
    eyebrow: { tr: 'Kiralama süreci', en: 'The chartering process' } as L,
    title: {
      tr: 'Talepten sabitlemeye, sabitlemeden tahliyeye',
      en: 'From enquiry to fixture, from fixture to discharge',
    } as L,
    lead: {
      tr: 'Charter işi bir e-posta zinciri değil; her adımı kayıtlı, sorumlusu belli bir süreçtir.',
      en: 'A charter is not an email chain; it is a process where every step is recorded and owned.',
    } as L,
    steps: [
      {
        no: '01',
        title: { tr: 'Talep ve yük analizi', en: 'Enquiry and cargo analysis' } as L,
        body: {
          tr: 'Yük tipi, miktar, stowage faktörü, liman kısıtları ve laycan penceresi netleştirilir. Bu aşamada sorulmayan soru, sonradan demuraj olarak geri döner.',
          en: 'Cargo type, quantity, stowage factor, port restrictions and the laycan window are established. A question not asked here comes back as demurrage later.',
        } as L,
      },
      {
        no: '02',
        title: { tr: 'Tonaj araştırması', en: 'Tonnage search' } as L,
        body: {
          tr: 'Armatör ve operatör ağımız ile pozisyon listeleri taranır; uygun gemiler teknik ve ticari açıdan kısa listeye alınır.',
          en: 'Position lists are worked through our owner and operator network; suitable vessels are shortlisted on both technical and commercial grounds.',
        } as L,
      },
      {
        no: '03',
        title: { tr: 'Pazarlık ve sabitleme', en: 'Negotiation and fixture' } as L,
        body: {
          tr: 'Navlun, laytime, demuraj/despatch, ödeme koşulları ve charter party maddeleri üzerinde teklif alışverişi yürütülür; mutabakat recap ile kayda geçer.',
          en: 'Offers are exchanged on freight, laytime, demurrage/despatch, payment terms and charter party clauses; agreement is recorded in the recap.',
        } as L,
      },
      {
        no: '04',
        title: { tr: 'Operasyon ve post-fixture', en: 'Operations and post-fixture' } as L,
        body: {
          tr: 'Yükleme, seyir ve tahliye boyunca gemi, acente ve terminal arasındaki iletişim yürütülür; laytime hesabı ve kapanış takip edilir.',
          en: 'Communication between vessel, agent and terminal is run through loading, voyage and discharge; laytime calculation and closing are followed to the end.',
        } as L,
      },
    ],
  },

  marineServices: {
    eyebrow: { tr: 'Deniz hizmetleri', en: 'Marine services' } as L,
    title: {
      tr: 'Yedekleme, refakat ve acil destek — operasyon tipine göre',
      en: 'Towage, escort and emergency support — by operation type',
    } as L,
    lead: {
      tr: 'Bir liman manevrası ile açık denizde yedeksiz kalmış bir gemiye müdahale, aynı başlık altında toplanamaz. Her operasyon tipini ayrı planlıyoruz.',
      en: 'A harbour manoeuvre and a response to a vessel without propulsion offshore do not belong under one heading. We plan each operation type separately.',
    } as L,
  },

  whyUs: {
    eyebrow: { tr: 'Neden biz', en: 'Why us' } as L,
    title: {
      tr: 'Farkı yaratan şey, işin sıkıştığı andaki davranıştır',
      en: 'The difference shows in how we behave when the job tightens',
    } as L,
    items: [
      {
        title: { tr: 'Kesintisiz erişim', en: 'Uninterrupted access' } as L,
        body: {
          tr: 'Operasyon hattımız 7/24 açıktır. Gece yarısı gelen bir liman değişikliği de mesai içi bir talep kadar hızlı karşılanır.',
          en: 'Our operations line is open around the clock. A port change at midnight is handled as quickly as a request in office hours.',
        } as L,
      },
      {
        title: { tr: 'Piyasa okuması', en: 'Market reading' } as L,
        body: {
          tr: 'Pozisyon listesi ve navlun seviyesi takibi günlük yapılır. Teklif verirken piyasanın nerede olduğunu biliyoruz.',
          en: 'Position lists and freight levels are tracked daily. When we quote, we know where the market actually is.',
        } as L,
      },
      {
        title: { tr: 'Yerel ağ', en: 'Local network' } as L,
        body: {
          tr: 'Türk limanlarında acente, römorkör ve terminal ilişkilerimiz kuruludur. Bu, sıkışık bir programda kazanılan saatler demektir.',
          en: 'Agency, tug and terminal relationships are established across Turkish ports — which means hours gained on a tight schedule.',
        } as L,
      },
      {
        title: { tr: 'Tek muhatap', en: 'One point of contact' } as L,
        body: {
          tr: 'Kiralama, operasyon ve evrak akışı için ayrı ayrı kişi aramanız gerekmez. Dosyanın sorumlusu bellidir.',
          en: 'You do not chase separate people for chartering, operations and documentation. Each file has a named owner.',
        } as L,
      },
      {
        title: { tr: 'Şeffaf raporlama', en: 'Transparent reporting' } as L,
        body: {
          tr: 'Pozisyon, ETA, yükleme hızı ve laytime durumu düzenli raporlanır. Sürpriz, yalnızca havada olur.',
          en: 'Position, ETA, loading rate and laytime status are reported regularly. Surprises should come from the weather, not from us.',
        } as L,
      },
      {
        title: { tr: 'Teknik dil', en: 'Technical fluency' } as L,
        body: {
          tr: 'Charter party maddesi, IMSBC yükümlülüğü ve bağlama hesabı konuşulduğunda tercümana ihtiyaç duymazsınız.',
          en: 'When charter party clauses, IMSBC obligations or lashing calculations come up, no translation layer is needed.',
        } as L,
      },
    ],
  },

  operations: {
    eyebrow: { tr: 'Sahadan', en: 'From the field' } as L,
    title: {
      tr: 'Anlattığımız işin fotoğrafı da var',
      en: 'The work we describe has photographs behind it',
    } as L,
    lead: {
      tr: 'Bu bölüm stok görsel için değil, kendi operasyon arşivimiz içindir. Her kayıt gerçek bir sefere, yedeklemeye veya proje yüküne aittir.',
      en: 'This section is not for stock imagery; it is our own operational record. Every entry belongs to a real voyage, tow or project shipment.',
    } as L,
  },
} as const
