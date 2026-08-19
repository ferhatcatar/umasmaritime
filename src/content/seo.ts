import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'

type SeoEntry = { title: string; description: string; keywords: string[] }

/**
 * Rapor bolum 12: SEO ekseni = hizmet adi + yuk tipi + cografya.
 * Basliklar 60, aciklamalar 155 karakter civarinda tutulmustur.
 * TODO: sirket adi netlestiginde basliklardaki marka soneki guncellenmeli.
 */
export const seo: Record<PageKey, Record<Locale, SeoEntry>> = {
  home: {
    tr: {
      title: 'Gemi Kiralama, Brokerlik ve Denizcilik Hizmetleri',
      description:
        'Türkiye merkezli gemi kiralama, gemi brokerliği, proje yükü, yedekleme ve acil deniz desteği. Karadeniz, Akdeniz ve küresel pazarlarda 7/24 operasyon.',
      keywords: ['gemi kiralama', 'gemi brokerliği', 'chartering', 'yedekleme hizmeti', 'proje yükü taşımacılığı'],
    },
    en: {
      title: 'International Ship Chartering & Marine Services',
      description:
        'Türkiye-based ship chartering, brokerage, project cargo, towage and emergency marine assistance across the Black Sea, Mediterranean and global markets. 24/7.',
      keywords: ['ship chartering', 'shipbroking', 'towage services', 'project cargo', 'marine services Turkey'],
    },
  },
  company: {
    tr: {
      title: 'Kurumsal — Ekip, Yetkinlik ve Çalışma Biçimimiz',
      description:
        'Kim olduğumuz, hangi işleri hangi disiplinle yürüttüğümüz ve gemi sahibi, yük sahibi ve acentelerle nasıl çalıştığımız.',
      keywords: ['denizcilik firması', 'chartering şirketi', 'kurumsal'],
    },
    en: {
      title: 'Company — Team, Capability and How We Work',
      description:
        'Who we are, the disciplines behind each service line, and how we work with shipowners, charterers and agents.',
      keywords: ['maritime company', 'chartering company Turkey', 'about'],
    },
  },
  chartering: {
    tr: {
      title: 'Gemi Kiralama (Chartering) — Voyage & Time Charter',
      description:
        'Dökme yük, çelik, hububat ve proje yükü için voyage ve time charter çözümleri. Doğru tonaj, uygun laycan ve piyasaya oturan anlaşma.',
      keywords: ['gemi kiralama', 'voyage charter', 'time charter', 'dökme yük kiralama', 'coaster kiralama'],
    },
    en: {
      title: 'Ship Chartering — Voyage & Time Charter Solutions',
      description:
        'Voyage and time charter solutions for dry bulk, steel, grain and project cargo. Right tonnage, workable laycan and a fixture that holds.',
      keywords: ['ship chartering', 'voyage charter', 'time charter', 'dry bulk chartering', 'coaster chartering'],
    },
  },
  shipbroking: {
    tr: {
      title: 'Gemi Brokerliği — Yük-Gemi Eşleştirme ve Fixture',
      description:
        'Coaster’dan supramax’a tonaj ağı, pazarlık yönetimi, recap hazırlığı ve post-fixture takibi. Piyasa okumasıyla desteklenen brokerlik.',
      keywords: ['gemi brokerliği', 'shipbroking', 'fixture', 'kuru yük brokerliği'],
    },
    en: {
      title: 'Ship Brokerage — Cargo–Vessel Matching & Fixtures',
      description:
        'Tonnage network from coaster to supramax, negotiation management, recap preparation and post-fixture follow-up, backed by market reading.',
      keywords: ['shipbroking', 'ship brokerage', 'dry cargo broker', 'fixture', 'post-fixture'],
    },
  },
  projectCargo: {
    tr: {
      title: 'Proje Yükü Taşımacılığı — Ağır ve Gabari Dışı Yük',
      description:
        'Ağır ünite, RES bileşeni, endüstriyel makine ve gabari dışı yükler için gemi seçimi, yükleme yöntemi ve uçtan uca koordinasyon.',
      keywords: ['proje yükü', 'ağır yük taşımacılığı', 'gabari dışı yük', 'heavy lift', 'RES yükü'],
    },
    en: {
      title: 'Project Cargo — Heavy Lift & Out-of-Gauge Transport',
      description:
        'Vessel selection, loading method and end-to-end coordination for heavy units, wind components, industrial machinery and out-of-gauge cargo.',
      keywords: ['project cargo', 'heavy lift shipping', 'out of gauge cargo', 'breakbulk project'],
    },
  },
  marineServices: {
    tr: {
      title: 'Deniz Hizmetleri — Yedekleme, Refakat ve Deniz Desteği',
      description:
        'Liman yedekleme, açık deniz yedekleme, refakat, manevra desteği ve standby hizmetleri; operasyon tipine göre ayrı planlanır.',
      keywords: ['deniz hizmetleri', 'römorkör hizmeti', 'yedekleme', 'marine services'],
    },
    en: {
      title: 'Marine Services — Towage, Escort and Assistance',
      description:
        'Harbour towage, sea towage, escort, manoeuvring support and standby — each planned separately by operation type, coordinated from one desk.',
      keywords: ['marine services', 'tug services', 'towage', 'standby vessel'],
    },
  },
  towage: {
    tr: {
      title: 'Yedekleme Hizmetleri — Liman ve Açık Deniz Römorkörü',
      description:
        'Rıhtım manevrası, dar su yolu geçişi ve limanlar arası çekme operasyonlarında römorkör desteği ve saha koordinasyonu.',
      keywords: ['yedekleme hizmetleri', 'römorkör', 'liman yedekleme', 'açık deniz yedekleme', 'sea towage'],
    },
    en: {
      title: 'Towage Services — Harbour and Ocean Towage',
      description:
        'Tug support and on-scene coordination for berthing manoeuvres, restricted waterway transits and inter-port tows.',
      keywords: ['towage services', 'harbour towage', 'ocean towage', 'tug boat services', 'barge tow'],
    },
  },
  escortTowage: {
    tr: {
      title: 'Refakat Hizmeti (Escort Towage) — Kısıtlı Su Yolları',
      description:
        'Boğaz geçişleri, dar kanallar ve hassas yüklerde dümen veya makine kaybı ihtimaline karşı hazır bekleyen refakat römorkörü.',
      keywords: ['refakat hizmeti', 'escort towage', 'boğaz geçişi römorkör', 'refakat römorkörü'],
    },
    en: {
      title: 'Escort Towage — Restricted Waterway Transits',
      description:
        'An escort tug held in readiness for strait transits, narrow channels and sensitive cargoes, against loss of steering or propulsion.',
      keywords: ['escort towage', 'escort tug', 'strait transit escort', 'tanker escort'],
    },
  },
  salvage: {
    tr: {
      title: 'Kurtarma ve Acil Müdahale — 7/24 Deniz Desteği',
      description:
        'Karaya oturma, makine arızası ve yedeksiz kalma durumlarında durum değerlendirmesi, kaynak yönlendirme ve saha koordinasyonu.',
      keywords: ['gemi kurtarma', 'salvage', 'acil deniz müdahalesi', 'karaya oturma'],
    },
    en: {
      title: 'Salvage & Emergency Response — 24/7 Marine Assistance',
      description:
        'Assessment, resource mobilisation and on-scene coordination for grounding, machinery failure and loss of propulsion. Answered around the clock.',
      keywords: ['salvage', 'emergency response', 'marine casualty', 'refloating', 'emergency towing'],
    },
  },
  cargoes: {
    tr: {
      title: 'Taşıdığımız Yükler — Çelik, Hububat, Gübre, Proje',
      description:
        'Çelik ürünleri, hububat, gübre, kömür, mineral, çimento, makine ve proje yükü. Her yük tipinin kendi istifleme ve mevzuat gereklilikleri.',
      keywords: ['çelik yükü', 'hububat taşımacılığı', 'gübre taşımacılığı', 'dökme yük', 'kırkambar'],
    },
    en: {
      title: 'Cargoes We Handle — Steel, Grain, Fertilizer, Project',
      description:
        'Steel products, grain, fertilizer, coal, minerals, cement, machinery and project cargo — each with its own stowage and regulatory requirements.',
      keywords: ['steel cargo chartering', 'grain shipping', 'fertilizer cargo', 'dry bulk cargo', 'breakbulk'],
    },
  },
  operatingAreas: {
    tr: {
      title: 'Operasyon Bölgeleri — Türkiye, Karadeniz, Akdeniz',
      description:
        'Türk limanları, Karadeniz havzası, Doğu ve Batı Akdeniz ile muhabir ağ üzerinden küresel pazarlarda faaliyet.',
      keywords: ['Karadeniz chartering', 'Akdeniz denizcilik', 'Türk limanları', 'operasyon bölgeleri'],
    },
    en: {
      title: 'Operating Areas — Türkiye, Black Sea, Mediterranean',
      description:
        'Active across Turkish ports, the Black Sea basin, the Eastern and Western Mediterranean, and global markets through correspondent partners.',
      keywords: ['Black Sea chartering', 'Mediterranean chartering', 'Turkish ports', 'short sea shipping'],
    },
  },
  operations: {
    tr: {
      title: 'Operasyonlar — Saha Kayıtları ve Vaka Anlatımları',
      description:
        'Yürüttüğümüz sefer, yedekleme ve proje yükü operasyonlarından kısa saha kayıtları; kararlar ve sonuçlar.',
      keywords: ['denizcilik operasyonları', 'vaka çalışması', 'proje yükü örnekleri'],
    },
    en: {
      title: 'Operations — Field Records and Case Notes',
      description:
        'Short field records from voyages, towage jobs and project cargo operations we have run — the decisions and the outcomes.',
      keywords: ['maritime operations', 'case study', 'project cargo examples'],
    },
  },
  insights: {
    tr: {
      title: 'Bilgi Merkezi — Piyasa ve Operasyon Rehberleri',
      description:
        'Charter party maddeleri, laycan yönetimi, IMSBC yükümlülükleri ve piyasa dinamikleri üzerine uygulamaya dönük içerikler.',
      keywords: ['charter party', 'laycan', 'IMSBC', 'denizcilik rehberi', 'navlun piyasası'],
    },
    en: {
      title: 'Insights — Market and Operational Guides',
      description:
        'Practical notes on charter party clauses, laycan management, IMSBC obligations and freight market dynamics.',
      keywords: ['charter party clauses', 'laycan', 'IMSBC code', 'freight market', 'shipping guide'],
    },
  },
  contact: {
    tr: {
      title: 'İletişim — 7/24 Operasyon Hattı ve Talep Kanalları',
      description:
        'Chartering ve operasyon ekiplerimize doğrudan ulaşın. Acil deniz desteği için 7/24 operasyon hattı açıktır.',
      keywords: ['denizcilik iletişim', '7/24 operasyon hattı', 'chartering iletişim'],
    },
    en: {
      title: 'Contact — 24/7 Operations Desk and Request Channels',
      description:
        'Reach our chartering and operations teams directly. The 24/7 operations line is open for urgent marine assistance.',
      keywords: ['maritime contact', '24/7 operations', 'chartering contact'],
    },
  },
  requestCharter: {
    tr: {
      title: 'Charter Talebi Gönder — Yük ve Laycan Bilgisiyle',
      description:
        'Yük tipi, miktar, yükleme ve tahliye limanı ile laycan bilgisini paylaşın; uygun tonaj alternatiflerini birlikte değerlendirelim.',
      keywords: ['charter talebi', 'gemi kiralama teklifi', 'navlun teklifi'],
    },
    en: {
      title: 'Request a Charter — Cargo, Ports and Laycan',
      description:
        'Share cargo type, quantity, load and discharge ports and laycan; we will come back with suitable tonnage alternatives.',
      keywords: ['request a charter', 'charter enquiry', 'freight quote', 'vessel enquiry'],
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
  marineAssistance: {
    tr: {
      title: 'Deniz Destek Talebi — 7/24 Acil Müdahale Formu',
      description:
        'Gemi adı, IMO numarası, mevcut pozisyon ve durum bilgisiyle acil deniz desteği talebi oluşturun. Talepler 7/24 karşılanır.',
      keywords: ['acil deniz desteği', 'römorkör talebi', 'kurtarma talebi'],
    },
    en: {
      title: 'Marine Assistance Request — 24/7 Emergency Form',
      description:
        'Raise an urgent marine assistance request with vessel name, IMO number, current position and condition. Answered around the clock.',
      keywords: ['marine assistance', 'emergency tug request', 'salvage request', 'vessel in distress'],
    },
  },
}
