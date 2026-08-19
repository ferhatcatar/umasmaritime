import type { PageContent } from '../blocks'

export const shipbrokingPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 02', en: 'Service 02' },
    title: {
      tr: 'Yük sahibi ile armatör arasındaki kritik bağlantı',
      en: 'The critical link between charterer and shipowner',
    },
    lead: {
      tr: 'Brokerlik, iki tarafı tanıştırmak değil; her iki tarafın da yürütebileceği bir anlaşmayı kurmaktır. Piyasa bilgisi, tonaj bilgisi ve pazarlık disiplini bir arada olmadan bu bağlantı kurulmaz.',
      en: 'Broking is not introducing two parties; it is building a deal both sides can actually perform. That link does not hold without market knowledge, tonnage knowledge and negotiating discipline.',
    },
    meta: [
      { term: { tr: 'Segment', en: 'Segment' }, value: { tr: 'Dry cargo · Breakbulk', en: 'Dry cargo · Breakbulk' } },
      { term: { tr: 'Kapsam', en: 'Scope' }, value: { tr: 'Fixture + post-fixture', en: 'Fixture + post-fixture' } },
      { term: { tr: 'Taraflar', en: 'Principals' }, value: { tr: 'Charterer · Owner', en: 'Charterer · Owner' } },
    ],
    image: 'container-berth',
  },
  cta: 'charter',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Değer önerisi', en: 'Value proposition' },
      title: {
        tr: 'Bilgiye dayanmayan bağlantı, iyi bir anlaşma değildir',
        en: 'A connection not grounded in information is not a good deal',
      },
      body: {
        tr: [
          'Piyasada gemi bulmak zor değildir; doğru gemiyi, doğru zamanda ve yürüyebilecek koşullarla bulmak zordur. Bir broker olarak katkımız, taraflar arasındaki mesafeyi kapatmak kadar, anlaşmanın sefer boyunca ayakta kalmasını sağlamaktır.',
          'Bunun için üç şeyi sürekli takip ederiz: segment bazında navlun seviyeleri, bölgesel tonaj bulunabilirliği ve tarafların geçmiş performansı. Bu üçü olmadan verilen tavsiye, tahmine dayanır.',
          'Sabitleme sonrası da masadan kalkmayız. Recap sonrası evrak akışı, NOR/SOF takibi, laytime hesabı ve ihtilaf öncesi mutabakat çalışmaları hizmetin parçasıdır.',
        ],
        en: [
          'Finding a ship is not the hard part; finding the right ship, at the right moment, on terms that can be performed is. Our contribution as broker is to close the distance between the parties and to keep the agreement standing through the voyage.',
          'That requires tracking three things continuously: freight levels by segment, regional tonnage availability and the past performance of the parties. Advice given without all three rests on guesswork.',
          'We do not leave the table once the fixture is done. Post-recap documentation, NOR/SOF follow-up, laytime calculation and pre-dispute reconciliation are part of the service.',
        ],
      },
      photo: 'vessel-bow-berth',
      photoSide: 'left',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Kapsam', en: 'Scope' },
      title: { tr: 'Brokerlik hizmetinin bileşenleri', en: 'What the brokerage service covers' },
      columns: 3,
      items: [
        {
          code: 'MKT',
          title: { tr: 'Piyasa raporlama', en: 'Market reporting' },
          body: {
            tr: 'İlgili segment ve rotadaki navlun seviyeleri, sabitlenen işler ve tonaj hareketleri düzenli olarak paylaşılır.',
            en: 'Freight levels, reported fixtures and tonnage movements on the relevant segment and route are shared regularly.',
          },
        },
        {
          code: 'MTC',
          title: { tr: 'Yük-gemi eşleştirme', en: 'Cargo–vessel matching' },
          body: {
            tr: 'Pozisyon listeleri ve yük portföyü karşılıklı taranır; teknik ve ticari uygunluk birlikte değerlendirilir.',
            en: 'Position lists and cargo books are worked against each other, with technical and commercial fit assessed together.',
          },
        },
        {
          code: 'NEG',
          title: { tr: 'Pazarlık yönetimi', en: 'Negotiation management' },
          body: {
            tr: 'Firm offer, counter ve subject açma/kaldırma süreci yazılı olarak yürütülür; her adım kayıt altındadır.',
            en: 'Firm offers, counters and the lifting of subjects are run in writing, with every step on the record.',
          },
        },
        {
          code: 'REC',
          title: { tr: 'Recap ve charter party', en: 'Recap and charter party' },
          body: {
            tr: 'Mutabakat tam ve tutarlı bir recap ile yazıya döker; charter party formu ve rider maddeleri hazırlanır.',
            en: 'The agreement is captured in a complete, consistent recap; the charter party form and rider clauses are prepared.',
          },
        },
        {
          code: 'PST',
          title: { tr: 'Post-fixture takibi', en: 'Post-fixture follow-up' },
          body: {
            tr: 'Yükleme ve tahliye boyunca pozisyon, ETA ve zaman kayıtları izlenir; taraflar arasında bilgi akışı sürdürülür.',
            en: 'Position, ETA and time records are monitored through loading and discharge, keeping information moving between the parties.',
          },
        },
        {
          code: 'LAY',
          title: { tr: 'Laytime ve mutabakat', en: 'Laytime and reconciliation' },
          body: {
            tr: 'SOF üzerinden laytime hesaplanır, demuraj/despatch tutarı hesaplanarak taraflara sunulur; anlaşmazlık büyümeden çözülmeye çalışılır.',
            en: 'Laytime is calculated from the SOF, demurrage or despatch is worked out and presented, and differences are addressed before they escalate.',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Terminoloji', en: 'Terminology' },
      title: { tr: 'Süreçte geçen temel kavramlar', en: 'Key terms used in the process' },
      lead: {
        tr: 'Anlaşmanın sağlığı, tarafların aynı kelimeden aynı şeyi anlamasına bağlıdır.',
        en: 'The health of a deal depends on both sides meaning the same thing by the same word.',
      },
      items: [
        {
          term: { tr: 'Laycan', en: 'Laycan' },
          value: {
            tr: 'Geminin yükleme limanında hazır bulunması gereken tarih aralığı. Erken varış kabul edilmek zorunda değildir; geç varış iptal hakkı doğurabilir.',
            en: 'The window in which the vessel must present at the load port. Early arrival need not be accepted; late arrival can trigger the cancelling option.',
          },
        },
        {
          term: { tr: 'NOR — Notice of Readiness', en: 'NOR — Notice of Readiness' },
          value: {
            tr: 'Geminin yükleme veya tahliyeye hazır olduğunu bildiren ihbar. Laytime saatinin başlaması genellikle geçerli bir NOR’a bağlıdır.',
            en: 'The notice that the vessel is ready to load or discharge. The laytime clock generally starts only on a valid NOR.',
          },
        },
        {
          term: { tr: 'Laytime', en: 'Laytime' },
          value: {
            tr: 'Yükleme ve tahliye için kiracıya tanınan süre. Aşılırsa demuraj, erken bitirilirse despatch doğar.',
            en: 'The time allowed to the charterer for loading and discharging. Exceeding it creates demurrage; finishing early can create despatch.',
          },
        },
        {
          term: { tr: 'Demuraj / Despatch', en: 'Demurrage / Despatch' },
          value: {
            tr: 'Laytime aşımı için ödenen günlük bedel ve erken bitirme durumunda kiracıya iade edilen tutar. Oranlar sabitleme öncesinde netleştirilir.',
            en: 'The daily amount payable for exceeding laytime, and the credit returned for finishing early. Both rates are agreed before fixing.',
          },
        },
        {
          term: { tr: 'SOF — Statement of Facts', en: 'SOF — Statement of Facts' },
          value: {
            tr: 'Liman operasyonundaki tüm zaman olaylarının kaydı. Laytime hesabının dayanağıdır; eksik tutulmuş bir SOF ihtilaf üretir.',
            en: 'The record of every time event in port. It is the basis of the laytime calculation; an incomplete SOF produces disputes.',
          },
        },
        {
          term: { tr: 'Subjects', en: 'Subjects' },
          value: {
            tr: 'Anlaşmanın bağlayıcı olması için kaldırılması gereken şartlar (stem, yönetim onayı, ambar muayenesi vb.).',
            en: 'Conditions that must be lifted before the deal becomes binding — stem, management approval, hold inspection and similar.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Broker sıfatıyla hareket ederiz', en: 'We act in the capacity of broker' },
      body: {
        tr: 'Brokerlik hizmetinde taraflar adına aracılık yaparız; taşıyan veya gemi sahibi sıfatı taşımayız. Komisyon esasları ve sorumluluk sınırları her iş için baştan yazılı olarak belirlenir.',
        en: 'In brokerage we act as intermediary on behalf of the principals; we are not the carrier or the owner. Commission terms and the limits of responsibility are agreed in writing at the outset of every job.',
      },
    },
    {
      type: 'photoband',
      image: 'coaster-underway',
      height: 'short',
      caption: {
        tr: 'Kısa deniz hattında coaster tonajı — küçük partilerde çoğu zaman en gerçekçi çözüm.',
        en: 'Coaster tonnage on a short-sea route — often the most realistic answer for small parcels.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['chartering', 'projectCargo', 'operatingAreas'],
    },
  ],
}
