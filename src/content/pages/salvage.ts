import type { PageContent } from '../blocks'

export const salvagePage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 05', en: 'Service 05' },
    title: {
      tr: 'İlk saatlerde verilen karar, hasarın büyüklüğünü belirler',
      en: 'What is decided in the first hours determines the scale of the loss',
    },
    lead: {
      tr: 'Karaya oturma, makine arızası, yangın veya su alma durumlarında zaman en pahalı kaynaktır. Durum değerlendirmesi, kaynak yönlendirme ve saha koordinasyonunu 7/24 esasıyla yürütürüz.',
      en: 'In grounding, machinery failure, fire or water ingress, time is the most expensive resource. We run assessment, resource mobilisation and on-scene coordination around the clock.',
    },
    meta: [
      { term: { tr: 'Erişim', en: 'Availability' }, value: { tr: '7/24 · Kesintisiz', en: '24/7 · Continuous' } },
      { term: { tr: 'İlk yanıt', en: 'First response' }, value: { tr: 'Telefonla anında', en: 'Immediate by phone' } },
      { term: { tr: 'Koordinasyon', en: 'Coordination' }, value: { tr: 'Otorite · Sigorta · Sörvey', en: 'Authority · Insurer · Surveyor' } },
    ],
    image: 'port-night',
  },
  cta: 'assistance',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: { tr: 'Panik değil, sıralama', en: 'Not panic — sequence' },
      body: {
        tr: [
          'Bir deniz kazasında her şey aynı anda acildir; ama her şey aynı anda yapılamaz. İlk iş, doğru sıralamayı kurmaktır: can güvenliği, çevresel risk, geminin stabilitesi ve ardından yükün durumu.',
          'Durum bilgisi eksikken alınan kararlar genellikle en pahalı olanlardır. Bu nedenle ilk temasta pozisyon, hava, draft, yatıklık, su alma ve makine durumunu net biçimde alırız.',
          'Sonraki adım kaynak yönlendirmedir: uygun çekme gücüne sahip römorkör, dalgıç ekibi, pompa kapasitesi, sörveyör ve gerekiyorsa mavna. Aynı anda liman otoritesi, sigortacı ve klas kuruluşuyla iletişim başlar.',
          'Müdahale boyunca tek bir kayıt hattı tutulur. Kararların kim tarafından, hangi bilgiye dayanarak alındığı sonradan yapılacak değerlendirme için önemlidir.',
        ],
        en: [
          'In a marine casualty everything is urgent at once, but not everything can be done at once. The first task is to set the sequence: life safety, environmental risk, the stability of the vessel, and then the condition of the cargo.',
          'Decisions taken while the picture is incomplete tend to be the most expensive ones. So at first contact we take a clear read on position, weather, draft, list, ingress and machinery status.',
          'Next comes mobilisation: a tug with adequate bollard pull, dive team, pumping capacity, surveyor and, if required, a barge. In parallel, communication opens with the port authority, insurer and class society.',
          'A single record line is kept throughout the response. Who decided what, and on what information, matters for the review that follows.',
        ],
      },
      photo: 'assistance-at-sea',
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Müdahale akışı', en: 'Response flow' },
      title: { tr: 'İlk temastan kapanışa', en: 'From first contact to closing' },
      tone: 'navy',
      items: [
        {
          title: { tr: 'İlk temas ve durum alımı', en: 'First contact and situation report' },
          body: {
            tr: 'Gemi kimliği, pozisyon, mürettebat durumu, su alma/yatıklık, makine ve dümen durumu, çevresel risk ve hava koşulu kayda alınır.',
            en: 'Vessel identity, position, crew status, ingress or list, machinery and steering condition, environmental risk and weather are recorded.',
          },
        },
        {
          title: { tr: 'Risk değerlendirmesi', en: 'Risk assessment' },
          body: {
            tr: 'Durumun kötüleşme hızı, stabilite riski ve kirlilik potansiyeli değerlendirilir; müdahale önceliği belirlenir.',
            en: 'The rate at which the situation may deteriorate, the stability risk and pollution potential are assessed, setting response priority.',
          },
        },
        {
          title: { tr: 'Kaynak yönlendirme', en: 'Mobilisation' },
          body: {
            tr: 'Gerekli çekme gücü, dalgıç ekibi, pompa ve ekipman belirlenip sahaya yönlendirilir; varış süresi taraflara bildirilir.',
            en: 'Required bollard pull, dive team, pumps and equipment are identified and dispatched, with ETA communicated to all parties.',
          },
        },
        {
          title: { tr: 'Otorite ve taraf bildirimi', en: 'Authority and party notification' },
          body: {
            tr: 'Liman otoritesi, sahil güvenlik, sigortacı, klas kuruluşu ve yük ilgilileriyle iletişim kurulur.',
            en: 'Contact is established with the port authority, coast guard, insurer, class society and cargo interests.',
          },
        },
        {
          title: { tr: 'Saha operasyonu', en: 'On-scene operation' },
          body: {
            tr: 'Yüzdürme, çekme, su tahliyesi, yük aktarımı veya emniyetli bölgeye götürme operasyonu yürütülür.',
            en: 'Refloating, towing, dewatering, cargo transfer or the move to a place of safety is carried out.',
          },
        },
        {
          title: { tr: 'Raporlama ve kapanış', en: 'Reporting and close-out' },
          body: {
            tr: 'Zaman çizelgesi, alınan kararlar ve kullanılan kaynaklar raporlanır; sigorta ve hukuki süreç için dokümantasyon teslim edilir.',
            en: 'The timeline, decisions taken and resources used are reported, and documentation handed over for the insurance and legal process.',
          },
        },
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: { tr: 'Acil durumda önce arayın', en: 'In an emergency, call first' },
      body: {
        tr: 'Formu doldurmak için beklemeyin. 7/24 operasyon hattımız açıktır; yazılı bilgi ilk temastan sonra tamamlanabilir. Dakikalar, sonradan telafi edilemeyecek tek kaynaktır.',
        en: 'Do not wait to fill in a form. Our 24/7 operations line is open; the written detail can follow the first call. Minutes are the one resource that cannot be recovered later.',
      },
    },
    {
      type: 'faq',
      eyebrow: { tr: 'Sık sorulanlar', en: 'Common questions' },
      title: { tr: 'Acil müdahaleye dair', en: 'On emergency response' },
      items: [
        {
          q: { tr: 'Hangi bilgiyle aramalıyım?', en: 'What information should I call with?' },
          a: {
            tr: 'Gemi adı, IMO numarası ve pozisyon yeterlidir. Kalan bilgiler görüşme sırasında tamamlanır; eksik bilgi aramayı geciktirmemelidir.',
            en: 'Vessel name, IMO number and position are enough to start. The rest is completed during the call; missing detail should never delay the call itself.',
          },
        },
        {
          q: { tr: 'Türkiye dışındaki bir olaya müdahale ediyor musunuz?', en: 'Do you respond outside Türkiye?' },
          a: {
            tr: 'Koordinasyon ve kaynak yönlendirme desteği bölge fark etmeksizin verilebilir. Saha müdahalesinin kapsamı ise konuma, mesafeye ve yerel yetkilendirmeye bağlıdır.',
            en: 'Coordination and mobilisation support can be provided regardless of region. The scope of physical on-scene response depends on location, distance and local authorisation.',
          },
        },
        {
          q: { tr: 'Sigorta süreciyle ilgileniyor musunuz?', en: 'Do you deal with the insurance process?' },
          a: {
            tr: 'Müdahale sırasında tutulan kayıtlar, zaman çizelgesi ve raporlar sigortacı ve sörveyörle paylaşılmak üzere hazırlanır. Sigorta talebinin yürütülmesi ise ilgili taraf ve hukuk danışmanının sorumluluğundadır.',
            en: 'Records, timelines and reports produced during the response are prepared for sharing with insurers and surveyors. Pursuing the claim itself remains with the party concerned and their legal advisers.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'assistance-at-sea',
      height: 'tall',
      caption: {
        tr: 'Açık denizde müdahale — ilk saatlerde kurulan sıralama sonucu belirler.',
        en: 'Response at sea — the sequence set in the first hours determines the outcome.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['marineServices', 'towage', 'escortTowage'],
    },
  ],
}
