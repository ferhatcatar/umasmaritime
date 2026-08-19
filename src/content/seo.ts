import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'

type SeoEntry = { title: string; description: string; keywords: string[] }

/**
 * SEO ekseni: hizmet adi + operasyon tipi + cografya.
 * Basliklar 60, aciklamalar 155 karakter civarinda tutulmustur.
 */
export const seo: Record<PageKey, Record<Locale, SeoEntry>> = {
  home: {
    tr: {
      title: 'Römorkör Refakat, Yedekleme ve Denizcilik Hizmetleri',
      description:
        'Boğaz geçişlerinde refakat, açık deniz yedekleme, bollard pull ve gemi deneme testleri, personel temini ve 7/24 acil müdahale. Marmara, Boğazlar ve Türkiye kıyıları.',
      keywords: ['römorkör hizmeti', 'refakat römorkörü', 'yedekleme hizmeti', 'bollard pull testi', 'gemi personeli temini'],
    },
    en: {
      title: 'Escort Towage, Marine Towing & Trials — UMAS Maritime',
      description:
        'Escort towage on strait transits, ocean and coastal towing, bollard pull and sea trials, crew supply and 24/7 emergency response across Türkiye and the Black Sea.',
      keywords: ['escort towage', 'towage services', 'bollard pull test', 'sea trials', 'marine crew supply'],
    },
  },
  company: {
    tr: {
      title: 'Kurumsal — Ekip, Yetkinlik ve Çalışma Biçimimiz',
      description:
        'Kim olduğumuz, refakat ve yedekleme işini hangi disiplinle yürüttüğümüz ve armatör, acente ve tersanelerle nasıl çalıştığımız.',
      keywords: ['denizcilik firması', 'römorkör firması', 'kurumsal'],
    },
    en: {
      title: 'Company — Team, Capability and How We Work',
      description:
        'Who we are, the discipline behind our escort and towage work, and how we work with owners, agents and shipyards.',
      keywords: ['maritime company', 'tug operator Turkey', 'about'],
    },
  },
  marineServices: {
    tr: {
      title: 'Deniz Hizmetleri — Refakat, Yedekleme ve Deneme Testleri',
      description:
        'Refakat, açık deniz yedekleme, bollard pull testi, gemi deneme seferi, standby ve personel temini; her biri operasyon tipine göre ayrı planlanır.',
      keywords: ['deniz hizmetleri', 'römorkör hizmeti', 'marine services', 'standby römorkör'],
    },
    en: {
      title: 'Marine Services — Escort, Towage, Trials and Standby',
      description:
        'Escort, ocean towage, bollard pull testing, sea trials, standby and crew supply — each planned separately by operation type.',
      keywords: ['marine services', 'tug services', 'standby vessel', 'marine support Turkey'],
    },
  },
  escortTowage: {
    tr: {
      title: 'Refakat Hizmeti (Escort Towage) — Boğaz Geçişleri',
      description:
        'Boğaz ve kanal geçişlerinde, hassas yük ve büyük boyutlu gemilerde dümen veya makine kaybına karşı hazır bekleyen refakat römorkörü.',
      keywords: ['refakat hizmeti', 'escort towage', 'boğaz geçişi römorkör', 'refakat römorkörü', 'İstanbul Boğazı römorkör'],
    },
    en: {
      title: 'Escort Towage — Strait and Canal Transits',
      description:
        'An escort tug held in readiness for strait and canal transits, sensitive cargoes and large vessels, against loss of steering or propulsion.',
      keywords: ['escort towage', 'escort tug', 'strait transit escort', 'tanker escort', 'Bosphorus escort tug'],
    },
  },
  towage: {
    tr: {
      title: 'Yedekleme Hizmetleri — Açık Deniz Çekme ve Mavna',
      description:
        'Mavna, ponton, yüzer ekipman ve seyir kabiliyeti kısıtlı gemilerin limanlar arası çekilmesi. Tow survey, halat donanımı ve hava penceresi planlaması dahil.',
      keywords: ['yedekleme hizmetleri', 'römorkör', 'açık deniz yedekleme', 'mavna çekme', 'ponton çekme'],
    },
    en: {
      title: 'Towage Services — Ocean and Coastal Towing',
      description:
        'Inter-port tows of barges, pontoons, floating equipment and vessels with restricted manoeuvrability, including tow survey and weather-window planning.',
      keywords: ['towage services', 'ocean towage', 'barge tow', 'dead ship tow', 'tug boat services'],
    },
  },
  trials: {
    tr: {
      title: 'Bollard Pull Testi ve Gemi Deneme Seferleri',
      description:
        'Römorkörler için sertifikalandırmaya uygun bollard pull testi; gemiler için hız, dönüş dairesi, tornistan ve makine deneme seferleri.',
      keywords: ['bollard pull testi', 'çekme gücü testi', 'gemi deneme seferi', 'sea trial', 'hız denemesi'],
    },
    en: {
      title: 'Bollard Pull Tests and Sea Trials',
      description:
        'Certification-grade bollard pull testing for tugs, and speed, turning circle, crash-stop and machinery trials for vessels.',
      keywords: ['bollard pull test', 'sea trials', 'speed trial', 'turning circle test', 'tug performance test'],
    },
  },
  crewing: {
    tr: {
      title: 'Gemi Personeli Temini — Kaptan, Makinist ve Tayfa',
      description:
        'Römorkör, hizmet teknesi ve saha operasyonları için belgeli kaptan, makinist, zabit ve tayfa temini. STCW uyumu ve belge takibi dahil.',
      keywords: ['gemi personeli temini', 'römorkör kaptanı', 'makinist temini', 'denizci temini', 'STCW personel'],
    },
    en: {
      title: 'Marine Crew Supply — Masters, Engineers and Ratings',
      description:
        'Certificated masters, engineers, officers and ratings for tugs, workboats and shore operations, with STCW compliance and certificate tracking.',
      keywords: ['marine crew supply', 'tug master', 'marine manning', 'STCW crew', 'crew agency Turkey'],
    },
  },
  emergency: {
    tr: {
      title: 'Acil Müdahale — 7/24 Römorkör ve Deniz Desteği',
      description:
        'Makine arızası, yedeksiz kalma ve sürüklenen demir durumlarında acil römorkör müdahalesi, emniyetli bölgeye çekme ve saha koordinasyonu.',
      keywords: ['acil müdahale', 'acil römorkör', 'makine arızası çekme', '7/24 römorkör'],
    },
    en: {
      title: 'Emergency Response — 24/7 Tug Assistance',
      description:
        'Urgent tug response, tow to a place of safety and on-scene coordination for machinery failure, loss of propulsion and dragging anchor.',
      keywords: ['emergency towing', 'emergency tug', 'vessel assistance', 'dead ship tow', '24/7 marine response'],
    },
  },
  operatingAreas: {
    tr: {
      title: 'Operasyon Bölgeleri — Marmara, Boğazlar ve Türkiye',
      description:
        'İstanbul ve Çanakkale boğazları, Marmara limanları, Türkiye kıyıları ile Karadeniz ve Akdeniz havzalarında faaliyet.',
      keywords: ['İstanbul Boğazı römorkör', 'Marmara römorkör', 'Karadeniz yedekleme', 'operasyon bölgeleri'],
    },
    en: {
      title: 'Operating Areas — Marmara, Turkish Straits and Beyond',
      description:
        'Active across the Istanbul and Çanakkale straits, the Marmara ports, the Turkish coastline and the Black Sea and Mediterranean basins.',
      keywords: ['Turkish Straits tug', 'Bosphorus towage', 'Black Sea towage', 'Marmara marine services'],
    },
  },
  operations: {
    tr: {
      title: 'Operasyonlar — Saha Kayıtları ve Vaka Anlatımları',
      description:
        'Yürüttüğümüz refakat geçişleri, çekme seferleri ve deneme testlerinden kısa saha kayıtları; kararlar ve sonuçlar.',
      keywords: ['denizcilik operasyonları', 'römorkör operasyonu', 'vaka çalışması'],
    },
    en: {
      title: 'Operations — Field Records and Case Notes',
      description:
        'Short field records from escort transits, tow voyages and trials we have run — the decisions and the outcomes.',
      keywords: ['maritime operations', 'towage case study', 'escort operation'],
    },
  },
  insights: {
    tr: {
      title: 'Bilgi Merkezi — Bollard Pull, Tow Survey ve Refakat',
      description:
        'Bollard pull hesabı, tow survey, refakat kararı, hava penceresi seçimi ve STCW belge takibi üzerine uygulamaya dönük notlar.',
      keywords: ['bollard pull hesabı', 'tow survey', 'refakat planlama', 'denizcilik rehberi'],
    },
    en: {
      title: 'Insights — Bollard Pull, Tow Survey and Escort Planning',
      description:
        'Practical notes on bollard pull calculation, tow survey, escort decisions, weather windows and STCW certificate tracking.',
      keywords: ['bollard pull calculation', 'tow survey', 'escort planning', 'towing guide'],
    },
  },
  contact: {
    tr: {
      title: 'İletişim — 7/24 Operasyon Hattı ve Talep Kanalları',
      description:
        'Operasyon ekibimize doğrudan ulaşın. Acil römorkör ihtiyacı ve deniz desteği için 7/24 operasyon hattı açıktır.',
      keywords: ['denizcilik iletişim', '7/24 operasyon hattı', 'römorkör iletişim'],
    },
    en: {
      title: 'Contact — 24/7 Operations Desk and Request Channels',
      description:
        'Reach our operations team directly. The 24/7 operations line is open for urgent tug requirements and marine assistance.',
      keywords: ['maritime contact', '24/7 operations', 'tug contact'],
    },
  },
  serviceRequest: {
    tr: {
      title: 'Teklif Talebi — Refakat, Yedekleme ve Test',
      description:
        'Operasyon türü, gemi bilgisi, bölge ve tarih paylaşın; uygun römorkör ve fiyat alternatiflerini birlikte değerlendirelim.',
      keywords: ['römorkör teklifi', 'yedekleme teklifi', 'refakat teklifi', 'bollard pull teklifi'],
    },
    en: {
      title: 'Request a Quote — Escort, Towage and Testing',
      description:
        'Share operation type, vessel details, area and dates; we will come back with suitable tug and pricing alternatives.',
      keywords: ['towage quote', 'escort tug quote', 'bollard pull quote', 'marine services enquiry'],
    },
  },
  emergencyRequest: {
    tr: {
      title: 'Acil Müdahale Talebi — 7/24 Operasyon Formu',
      description:
        'Gemi adı, IMO numarası, mevcut pozisyon ve durum bilgisiyle acil müdahale talebi oluşturun. Talepler 7/24 karşılanır.',
      keywords: ['acil müdahale talebi', 'acil römorkör talebi', 'deniz desteği'],
    },
    en: {
      title: 'Emergency Request — 24/7 Operations Form',
      description:
        'Raise an urgent request with vessel name, IMO number, current position and condition. Answered around the clock.',
      keywords: ['emergency tug request', 'vessel in distress', 'urgent marine assistance'],
    },
  },
  credits: {
    tr: {
      title: 'Görsel Kaynakları ve Lisanslar',
      description:
        'Sitede geçici olarak kullanılan denizcilik görsellerinin kaynak, sahip ve lisans bilgileri.',
      keywords: ['görsel lisans', 'telif', 'kaynak'],
    },
    en: {
      title: 'Image Credits and Licences',
      description:
        'Source, author and licence details for the maritime imagery used temporarily on this site.',
      keywords: ['image credits', 'licence', 'attribution'],
    },
  },
}
