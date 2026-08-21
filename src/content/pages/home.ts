import type { Locale } from '../site'

type L = Record<Locale, string>

/**
 * ANA SAYFA METINLERI
 * 01 HERO / 02 WHAT WE DO / 03 HOW A DELIVERY RUNS / 04 WHY US / 05 FIELD
 */
export const home = {
  hero: {
    eyebrow: {
      tr: 'Ege · Akdeniz · Marmara',
      en: 'Aegean · Mediterranean · Marmara',
    } as L,
    title: {
      tr: 'Rotanızı siz belirleyin, gerisini biz üstlenelim.',
      en: 'Set the course — we take care of the rest.',
    } as L,
    lead: {
      tr: 'Transfer seferleri, belgeli kaptan ve mürettebat temini, periyodik bakım ve motor revizyonu. Üçü de aynı ekipte, aynı sorumlulukta.',
      en: 'Delivery passages, certificated masters and crew, scheduled servicing and engine overhaul — all in one team, under one responsibility.',
    } as L,
  },

  /** Hero altindaki ikonlu hizmet seridi */
  chips: [
    { key: 'delivery' as const,    icon: 'yacht',   label: { tr: 'Yat Transferi', en: 'Yacht Delivery' } as L },
    { key: 'crew' as const,        icon: 'crew',    label: { tr: 'Yat Personeli', en: 'Yacht Crew' } as L },
    { key: 'maintenance' as const, icon: 'service', label: { tr: 'Periyodik Bakım', en: 'Scheduled Servicing' } as L },
    { key: 'maintenance' as const, icon: 'engine',  label: { tr: 'Motor Revizyonu', en: 'Engine Overhaul' } as L },
    { key: 'maintenance' as const, icon: 'survey',  label: { tr: 'Makine Ekspertizi', en: 'Machinery Survey' } as L },
    { key: 'maintenance' as const, icon: 'parts',   label: { tr: 'Yedek Parça', en: 'Spare Parts' } as L },
  ],

  /**
   * Guven seridi — yalnizca sitede zaten yazili olan, dogrulanabilir iddialar.
   * TODO: Mesleki sorumluluk sigortasi varsa dorduncu madde olarak eklenebilir.
   */
  trust: [
    { icon: 'badge',    label: { tr: 'Belgeli ekip', en: 'Certificated crew' } as L },
    { icon: 'warranty', label: { tr: '6 ay işçilik garantisi', en: '6-month workmanship warranty' } as L },
    { icon: 'pin',      label: { tr: 'Ege · Akdeniz · Marmara', en: 'Aegean · Med · Marmara' } as L },
  ],

  whatWeDo: {
    eyebrow: { tr: 'Ne yapıyoruz', en: 'What we do' } as L,
    title: {
      tr: 'Üç hizmet, tek sorumluluk',
      en: 'Three services, one responsibility',
    } as L,
    lead: {
      tr: 'Transferi yapan ekip teknenin bakım geçmişini bilir, bakımı yapan kişi teknenin nasıl kullanıldığını görür. Bilgi tek yerde birikir.',
      en: 'The crew running the delivery knows the maintenance history; the person doing the maintenance sees how she is used. The knowledge accumulates in one place.',
    } as L,
  },

  process: {
    eyebrow: { tr: 'Transfer nasıl yürür', en: 'How a delivery runs' } as L,
    title: {
      tr: 'Sefer, limandan çıkmadan önce başlar',
      en: 'The passage begins before she leaves the berth',
    } as L,
    lead: {
      tr: 'İyi bir transferin farkı denizde değil, kalkıştan önceki hazırlıkta ortaya çıkar.',
      en: 'What separates a good delivery shows in the preparation before departure, not at sea.',
    } as L,
    steps: [
      {
        no: '01',
        title: { tr: 'Tekne kontrolü', en: 'Vessel inspection' } as L,
        body: {
          tr: 'Makine, donanım, elektrik, emniyet ekipmanı ve belge geçerlilikleri yerinde incelenir; eksikler yazılı bildirilir.',
          en: 'Machinery, rig, electrics, safety gear and certificate validity are checked on site, and shortfalls reported in writing.',
        } as L,
      },
      {
        no: '02',
        title: { tr: 'Rota ve hava penceresi', en: 'Route and weather window' } as L,
        body: {
          tr: 'Güzergâh, günlük mesafe, ikmal noktaları ve sığınma limanları belirlenir; gerçekçi bir varış aralığı verilir.',
          en: 'Route, daily distances, fuelling stops and ports of refuge are set, and a realistic arrival window is given.',
        } as L,
      },
      {
        no: '03',
        title: { tr: 'Ekip, evrak ve sigorta', en: 'Crew, paperwork and insurance' } as L,
        body: {
          tr: 'Sefere uygun kaptan ve mürettebat belirlenir; poliçenin transferi kapsayıp kapsamadığı birlikte kontrol edilir.',
          en: 'A master and crew suited to the passage are assigned, and we check together whether the policy covers a delivery.',
        } as L,
      },
      {
        no: '04',
        title: { tr: 'Sefer ve teslim', en: 'Passage and handover' } as L,
        body: {
          tr: 'Günlük pozisyon bilgisi paylaşılır; varışta bağlama, temizlik ve teslim tutanağı tamamlanır.',
          en: 'Position is reported daily; on arrival she is moored, cleaned and handed over against a signed note.',
        } as L,
      },
    ],
  },

  whyUs: {
    eyebrow: { tr: 'Neden biz', en: 'Why us' } as L,
    title: {
      tr: 'Farkı yaratan şey, siz teknede değilken yapılan iştir',
      en: 'The difference is the work done while you are not aboard',
    } as L,
    items: [
      {
        title: { tr: 'Fotoğraflı kayıt', en: 'Photographic record' } as L,
        body: {
          tr: 'Yapılan her iş fotoğraflanır. Siz teknede olsanız da olmasanız da aynı rapor iletilir.',
          en: 'Every job is photographed. The same report reaches you whether or not you were there.',
        } as L,
      },
      {
        title: { tr: 'Onaysız iş yok', en: 'Nothing without approval' } as L,
        body: {
          tr: 'İş sırasında çıkan ek kalem ayrıca sorulur; onaylanmayan hiçbir şey faturaya girmez.',
          en: 'Anything found mid-job is raised separately; nothing unapproved reaches the invoice.',
        } as L,
      },
      {
        title: { tr: 'Gerçekçi tarih', en: 'Realistic dates' } as L,
        body: {
          tr: 'Hava beklenmesi gerekiyorsa beklenir. İşi almak için verilen iyimser tarih iki tarafı da zarara sokar.',
          en: 'If weather must be waited out, it is. An optimistic date given to win the job costs both sides.',
        } as L,
      },
      {
        title: { tr: 'Belgeli ekip', en: 'Certificated crew' } as L,
        body: {
          tr: 'Tekneye çıkan herkesin yeterlik belgesi ve deneyimi önceden doğrulanır. Eksik belgeyle kimse gitmez.',
          en: 'Everyone who steps aboard has had their certificate and experience verified. Nobody sails on incomplete papers.',
        } as L,
      },
      {
        title: { tr: 'Tek muhatap', en: 'One point of contact' } as L,
        body: {
          tr: 'Transfer, personel ve bakım için ayrı ayrı kişi aramanız gerekmez. Dosyanın sorumlusu bellidir.',
          en: 'You do not chase separate people for delivery, crew and maintenance. Each file has a named owner.',
        } as L,
      },
      {
        title: { tr: 'Bildiğimiz sular', en: 'Waters we know' } as L,
        body: {
          tr: 'Ege, Akdeniz ve Marmara kıyılarında çalışıyoruz. Marina, demir yeri ve mevsim koşullarını tanıyoruz.',
          en: 'We work the Aegean, Mediterranean and Marmara coasts, and we know the marinas, anchorages and seasons.',
        } as L,
      },
    ],
  },

  field: {
    eyebrow: { tr: 'Sahadan', en: 'From the field' } as L,
    title: {
      tr: 'Anlattığımız işin fotoğrafı da olacak',
      en: 'The work we describe will have photographs behind it',
    } as L,
    lead: {
      tr: 'Bu bölüm stok görsel için değil, kendi sefer arşivimiz içindir. Aşağıdakiler geçici kadrajlardır; ilk seferler tamamlandıkça kendi fotoğraflarımızla değiştirilecek.',
      en: 'This section is not for stock imagery but for our own record. The frames below are temporary and will be replaced with our own photographs as the first passages are completed.',
    } as L,
  },
} as const
