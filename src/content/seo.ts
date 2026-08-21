import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'

type SeoEntry = { title: string; description: string; keywords: string[] }

/**
 * SEO ekseni: hizmet adi + tekne tipi + cografya (Ege / Akdeniz / Marmara).
 * Basliklar 60, aciklamalar 155 karakter civarinda tutulmustur.
 */
export const seo: Record<PageKey, Record<Locale, SeoEntry>> = {
  home: {
    tr: {
      title: 'Yat Transferi, Yat Personeli ve Motor Revizyonu',
      description:
        'Ege, Akdeniz ve Marmara kıyılarında yat transferi, belgeli kaptan ve mürettebat temini, periyodik bakım ve motor revizyonu. UMAS Maritime.',
      keywords: ['yat transferi', 'yat delivery', 'yat personeli', 'yat kaptanı', 'yat motor revizyonu'],
    },
    en: {
      title: 'Yacht Delivery, Crew and Engine Overhaul — UMAS Maritime',
      description:
        'Yacht delivery, certificated masters and crew, scheduled servicing and engine overhaul along the Aegean, Mediterranean and Marmara coasts.',
      keywords: ['yacht delivery Turkey', 'yacht crew', 'yacht engine overhaul', 'yacht skipper hire', 'Aegean yacht delivery'],
    },
  },
  company: {
    tr: {
      title: 'Kurumsal — Nasıl Çalışıyoruz',
      description:
        'Yat transferi, personel temini ve teknik bakımı tek elden yürüten bir denizcilik firmasıyız. Çalışma kurallarımız ve kapsamımız.',
      keywords: ['yat hizmetleri firması', 'denizcilik firması', 'kurumsal'],
    },
    en: {
      title: 'Company — How We Work',
      description:
        'A marine company running yacht delivery, crew supply and technical maintenance under one roof. Our working rules and our scope.',
      keywords: ['yacht services company', 'marine services Turkey', 'about'],
    },
  },
  delivery: {
    tr: {
      title: 'Yat Transferi — Ege, Akdeniz ve Marmara',
      description:
        'Yatınızı belgeli ekiple gideceği limana götürüyoruz. Sefer öncesi kontrol, hava penceresi, rota planı, günlük pozisyon raporu ve varışta teslim.',
      keywords: ['yat transferi', 'yat delivery', 'tekne nakli', 'yat teslim seferi', 'yat götürme hizmeti'],
    },
    en: {
      title: 'Yacht Delivery — Aegean, Mediterranean, Marmara',
      description:
        'We deliver your yacht with a certificated crew: pre-departure inspection, weather window, passage plan, daily position reports and handover on arrival.',
      keywords: ['yacht delivery', 'yacht delivery Turkey', 'boat transport by sea', 'delivery skipper', 'Mediterranean yacht delivery'],
    },
  },
  crew: {
    tr: {
      title: 'Yat Personeli — Kaptan, Makinist ve Mürettebat',
      description:
        'Yatınız için belgeli kaptan, makinist, mürettebat ve aşçı temini. Sezonluk, sefer bazlı veya gün bazlı; belge ve deneyim önceden doğrulanır.',
      keywords: ['yat personeli', 'yat kaptanı', 'yat mürettebatı', 'tekne kaptanı kiralama', 'sezonluk yat personeli'],
    },
    en: {
      title: 'Yacht Crew — Masters, Engineers and Deckhands',
      description:
        'Certificated masters, engineers, deckhands and cooks for your yacht — by season, by passage or by the day, with papers verified in advance.',
      keywords: ['yacht crew', 'hire yacht skipper', 'yacht deckhand', 'yacht engineer', 'seasonal yacht crew'],
    },
  },
  maintenance: {
    tr: {
      title: 'Yat Bakım ve Motor Revizyonu — 6 Ay İşçilik Garantisi',
      description:
        'Periyodik bakım, motor revizyonu, makine ekspertizi ve yedek parça tedariği. Makine işlerinde işçilik garantisi 6 ay, her iş fotoğraflı raporlanır.',
      keywords: ['yat motor revizyonu', 'periyodik bakım', 'makine ekspertizi', 'yat yedek parça', 'tekne motor bakımı'],
    },
    en: {
      title: 'Yacht Servicing & Engine Overhaul — 6-Month Warranty',
      description:
        'Scheduled servicing, engine overhaul, machinery survey and spare parts supply. Six-month workmanship warranty, every job documented with photographs.',
      keywords: ['yacht engine overhaul', 'marine engine service', 'machinery survey', 'yacht spare parts', 'boat servicing Turkey'],
    },
  },
  operations: {
    tr: {
      title: 'Seferler — Saha Kayıtları',
      description:
        'Yürüttüğümüz transfer, bakım ve sezon çalışmalarından kısa saha kayıtları; kararlar ve sonuçlar.',
      keywords: ['yat transfer örnekleri', 'sefer kaydı', 'referans'],
    },
    en: {
      title: 'Passages — Field Records',
      description:
        'Short field records from the deliveries, maintenance jobs and seasons we have run — the decisions and the outcomes.',
      keywords: ['yacht delivery case study', 'passage record', 'references'],
    },
  },
  insights: {
    tr: {
      title: 'Bilgi Merkezi — Hava Penceresi, Makine Bakımı, Sigorta',
      description:
        'Ege’de hava penceresi seçimi, makine bakım aralıkları, poliçe maddeleri ve yeterlik belgeleri üzerine uygulamaya dönük notlar.',
      keywords: ['yat sigortası transfer', 'makine bakım aralığı', 'hava penceresi', 'yeterlik belgesi'],
    },
    en: {
      title: 'Insights — Weather Windows, Engine Care, Insurance',
      description:
        'Practical notes on choosing a weather window in the Aegean, engine service intervals, policy clauses and certificates of competency.',
      keywords: ['yacht insurance delivery', 'engine service interval', 'weather window', 'skipper certificate'],
    },
  },
  contact: {
    tr: {
      title: 'İletişim — Teklif ve Bilgi',
      description:
        'Transfer, personel ve bakım talepleriniz için doğrudan bize ulaşın. Tekne bilgisi ve tarihle yazın, aynı gün dönüş yapalım.',
      keywords: ['yat hizmetleri iletişim', 'yat transferi teklif', 'iletişim'],
    },
    en: {
      title: 'Contact — Quotes and Enquiries',
      description:
        'Reach us directly for delivery, crew and maintenance enquiries. Write with the vessel details and dates and we will come back the same day.',
      keywords: ['yacht services contact', 'yacht delivery quote', 'contact'],
    },
  },
  serviceRequest: {
    tr: {
      title: 'Teklif Talebi — Transfer, Personel, Revizyon',
      description:
        'Tekne bilgisi, güzergâh ve tarih paylaşın; gerçekçi bir süre ve fiyat için ihtiyacımız olan bilgiler bu formda.',
      keywords: ['yat transferi teklif', 'yat personeli talebi', 'yat bakım teklifi'],
    },
    en: {
      title: 'Request a Quote — Delivery, Crew, Overhaul',
      description:
        'Share the vessel details, route and dates. This form carries everything we need for a realistic duration and price.',
      keywords: ['yacht delivery quote', 'yacht crew enquiry', 'yacht maintenance quote'],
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
