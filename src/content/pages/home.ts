import type { Locale } from '../site'

type L = Record<Locale, string>

/**
 * ANA SAYFA METINLERI
 * 01 HERO / 02 WHAT WE DO / 03 COVERAGE / 04 OPERATION TYPES
 * 05 HOW WE PLAN / 06 TRIALS & CREW / 07 WHY US / 08 OPERATIONS / 09 REQUEST
 */
export const home = {
  hero: {
    eyebrow: {
      tr: 'Marmara · Boğazlar · Türkiye Kıyıları',
      en: 'Marmara · Turkish Straits · Türkiye',
    } as L,
    title: {
      tr: 'Römorkör orada olduğu için hiçbir şey olmaz.',
      en: 'Nothing happens, because the tug is already there.',
    } as L,
    lead: {
      tr: 'Boğaz geçişlerinde refakat, açık denizde yedekleme, bollard pull ve gemi deneme testleri, personel temini ve 7/24 acil müdahale. Tek operasyon masasından yürütülür.',
      en: 'Escort on strait transits, towage at sea, bollard pull and vessel trials, crew supply and 24/7 emergency response — all run from a single operations desk.',
    } as L,
  },

  whatWeDo: {
    eyebrow: { tr: 'Ne yapıyoruz', en: 'What we do' } as L,
    title: {
      tr: 'Beş hizmet hattı, tek operasyon disiplini',
      en: 'Five service lines, one operating discipline',
    } as L,
    lead: {
      tr: 'Her hizmet hattının kendi teknik gereklilikleri var; ancak hepsi aynı hazırlık, takip ve raporlama standardıyla yürütülüyor.',
      en: 'Each line has its own technical requirements, yet all are run to the same standard of preparation, follow-up and reporting.',
    } as L,
  },

  coverage: {
    eyebrow: { tr: 'Operasyon bölgeleri', en: 'Coverage' } as L,
    title: {
      tr: 'Bulunduğumuz sular, bildiğimiz akıntılar',
      en: 'The waters we sit in, the currents we know',
    } as L,
    lead: {
      tr: 'Bölge bilgisi haritadaki mesafeden fazlasıdır: akıntı rejimi, geçiş kuralları, trafik yoğunluğu ve hava penceresi. Çalıştığımız her bölgede bunları biliyoruz.',
      en: 'Regional knowledge is more than distance on a chart: current regime, transit rules, traffic density and weather windows. We know these in every area we work.',
    } as L,
  },

  planning: {
    eyebrow: { tr: 'Nasıl planlıyoruz', en: 'How we plan' } as L,
    title: {
      tr: 'Talepten çözmeye, her adımın bir sorumlusu var',
      en: 'From enquiry to casting off, every step has an owner',
    } as L,
    lead: {
      tr: 'Römorkör işinde iyi sonuç sahada değil, planlama masasında belirlenir.',
      en: 'In tug work the outcome is decided at the planning desk, not on the water.',
    } as L,
    steps: [
      {
        no: '01',
        title: { tr: 'Talep ve kapsam analizi', en: 'Enquiry and scope analysis' } as L,
        body: {
          tr: 'Operasyon türü, gemi veya ünite boyutları, bölge, tarih ve süre kayda alınır. Bu aşamada sorulmayan soru, sahada gecikme olarak geri döner.',
          en: 'Operation type, vessel or unit dimensions, area, dates and duration are recorded. A question not asked here comes back as delay on site.',
        } as L,
      },
      {
        no: '02',
        title: { tr: 'Güç ve ekipman hesabı', en: 'Power and equipment calculation' } as L,
        body: {
          tr: 'Gereken bollard pull, halat donanımı ve yedek ekipman belirlenir; hava ve akıntı koşulları hesaba katılır.',
          en: 'Required bollard pull, towline arrangement and spare gear are specified, allowing for wind and current.',
        } as L,
      },
      {
        no: '03',
        title: { tr: 'İzin ve koordinasyon', en: 'Clearances and coordination' } as L,
        body: {
          tr: 'Liman otoritesi bildirimi, geçiş izinleri, kılavuz kaptan ve acente koordinasyonu tamamlanır.',
          en: 'Port authority notification, transit permissions, pilot and agency coordination are completed.',
        } as L,
      },
      {
        no: '04',
        title: { tr: 'Operasyon ve raporlama', en: 'Operation and reporting' } as L,
        body: {
          tr: 'Saha boyunca pozisyon ve hava takibi sürdürülür; operasyon sonunda zaman çizelgesi ve kayıtlar teslim edilir.',
          en: 'Position and weather are monitored throughout, and the timeline and records are handed over at completion.',
        } as L,
      },
    ],
  },

  services: {
    eyebrow: { tr: 'Operasyon tipleri', en: 'Operation types' } as L,
    title: {
      tr: 'Refakat, çekme, test — her biri ayrı planlanır',
      en: 'Escort, towage, testing — each planned separately',
    } as L,
    lead: {
      tr: 'Bir boğaz geçişinde refakat ile açık denizde bir mavnanın çekilmesi aynı başlık altında toplanamaz. Her operasyon tipini ayrı ele alıyoruz.',
      en: 'An escort through a strait and a barge tow offshore do not belong under one heading. We treat each operation type separately.',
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
          tr: 'Operasyon hattımız 7/24 açıktır. Gece yarısı gelen bir geçiş değişikliği de mesai içi bir talep kadar hızlı karşılanır.',
          en: 'Our operations line is open around the clock. A transit change at midnight is handled as quickly as a request in office hours.',
        } as L,
      },
      {
        title: { tr: 'Boğaz bilgisi', en: 'Knowledge of the straits' } as L,
        body: {
          tr: 'Akıntı rejimi, geçiş kuralları ve trafik düzeni günlük takip edilir. Planı buna göre kurar, sürprizi azaltırız.',
          en: 'Current regime, transit rules and traffic patterns are followed daily. We build the plan around them and cut down the surprises.',
        } as L,
      },
      {
        title: { tr: 'Belgeli kadro', en: 'Certificated crew' } as L,
        body: {
          tr: 'Sahaya çıkan her personelin belgesi önceden doğrulanır. Eksik evrak yüzünden duran operasyon bizim işimiz değildir.',
          en: 'Every person we put on site has documentation verified beforehand. An operation stopped by missing paperwork is not our way of working.',
        } as L,
      },
      {
        title: { tr: 'Tek muhatap', en: 'One point of contact' } as L,
        body: {
          tr: 'Planlama, saha ve evrak akışı için ayrı ayrı kişi aramanız gerekmez. Dosyanın sorumlusu bellidir.',
          en: 'You do not chase separate people for planning, field work and documentation. Each file has a named owner.',
        } as L,
      },
      {
        title: { tr: 'Ölçülebilir çıktı', en: 'Measurable output' } as L,
        body: {
          tr: 'Test ve operasyon sonuçları koşullarıyla birlikte raporlanır. Rakamın hangi şartlarda alındığı da kayıttadır.',
          en: 'Test and operation results are reported together with their conditions. The circumstances behind a figure are on record too.',
        } as L,
      },
      {
        title: { tr: 'Gerçekçi taahhüt', en: 'Realistic commitment' } as L,
        body: {
          tr: 'Tutulamayacak bir saat veya güç vermeyiz. İşi almak için verilen iyimser söz, sahada iki tarafı da zarara sokar.',
          en: 'We do not promise an hour or a pull we cannot deliver. An optimistic commitment made to win the job costs both sides on the water.',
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
      tr: 'Bu bölüm stok görsel için değil, kendi operasyon arşivimiz içindir. Her kayıt gerçek bir refakat geçişine, çekme seferine veya deneme testine aittir.',
      en: 'This section is not for stock imagery; it is our own operational record. Every entry belongs to a real escort transit, tow voyage or trial.',
    } as L,
  },
} as const
