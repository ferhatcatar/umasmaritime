import type { PageContent } from '../blocks'

export const emergencyPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 05', en: 'Service 05' },
    title: {
      tr: 'İlk saatlerde verilen karar, hasarın büyüklüğünü belirler',
      en: 'What is decided in the first hours determines the scale of the loss',
    },
    lead: {
      tr: 'Makine arızası, yedeksiz kalma veya seyir kabiliyetinin kaybı durumlarında müdahale, emniyetli bölgeye çekme ve saha koordinasyonu sağlıyoruz. Talep gün ve saat fark etmeksizin karşılanır.',
      en: 'We provide response, tow to a place of safety and on-scene coordination in cases of machinery failure, loss of propulsion or loss of manoeuvrability. Requests are answered at any hour.',
    },
    image: 'assistance-at-sea',
    meta: [
      { term: { tr: 'Erişim', en: 'Availability' }, value: { tr: '7/24 · Kesintisiz', en: '24/7 · Continuous' } },
      { term: { tr: 'İlk yanıt', en: 'First response' }, value: { tr: 'Telefonla anında', en: 'Immediate by phone' } },
      { term: { tr: 'Koordinasyon', en: 'Coordination' }, value: { tr: 'Otorite · Acente · Sörvey', en: 'Authority · Agency · Survey' } },
    ],
  },
  cta: 'emergency',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: { tr: 'Panik değil, sıralama', en: 'Not panic — sequence' },
      body: {
        tr: [
          'Denizde bir arıza durumunda her şey aynı anda acildir; ama her şey aynı anda yapılamaz. İlk iş doğru sıralamayı kurmaktır: can güvenliği, çevresel risk, geminin pozisyon güvenliği ve ardından operasyonun devamı.',
          'Durum bilgisi eksikken alınan kararlar genellikle en pahalı olanlardır. Bu nedenle ilk temasta pozisyon, hava, draft, makine ve dümen durumunu net biçimde alırız.',
          'Sonraki adım kaynak yönlendirmedir: yeterli çekme gücüne sahip römorkör, gerekiyorsa ek ekipman ve saha ekibi. Aynı anda liman otoritesi, acente ve armatörle iletişim başlar.',
          'Müdahale boyunca tek bir kayıt hattı tutulur. Kararların kim tarafından, hangi bilgiye dayanarak alındığı sonradan yapılacak değerlendirme için önemlidir.',
        ],
        en: [
          'When something fails at sea, everything is urgent at once — but not everything can be done at once. The first task is to set the sequence: life safety, environmental risk, the vessel’s positional safety, and then continuity of the operation.',
          'Decisions taken while the picture is incomplete tend to be the most expensive ones. So at first contact we take a clear read on position, weather, draft, machinery and steering.',
          'Next comes mobilisation: a tug with adequate bollard pull, additional equipment where needed, and a field team. In parallel, communication opens with the port authority, the agent and the owner.',
          'A single record line is kept throughout the response. Who decided what, and on what information, matters for the review that follows.',
        ],
      },
      photo: 'port-night',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Kapsam', en: 'Scope' },
      title: { tr: 'Hangi durumlarda müdahale ediyoruz', en: 'The situations we respond to' },
      columns: 2,
      tone: 'navy',
      items: [
        {
          code: '01',
          title: { tr: 'Makine veya dümen arızası', en: 'Machinery or steering failure' },
          body: {
            tr: 'Seyir kabiliyetini kaybeden geminin kontrol altına alınması ve emniyetli bölgeye çekilmesi.',
            en: 'Bringing a vessel that has lost manoeuvrability under control and towing her to a place of safety.',
          },
        },
        {
          code: '02',
          title: { tr: 'Sürüklenen demir', en: 'Dragging anchor' },
          body: {
            tr: 'Kötü havada demir tarayan gemiye acil römorkör desteği ve pozisyon kontrolü.',
            en: 'Urgent tug support and position control for a vessel dragging anchor in heavy weather.',
          },
        },
        {
          code: '03',
          title: { tr: 'Yedeksiz kalan ünite', en: 'Tow parted' },
          body: {
            tr: 'Çekme halatı kopan mavna, ponton veya ünitenin yeniden bağlanması.',
            en: 'Reconnecting a barge, pontoon or unit after a towline has parted.',
          },
        },
        {
          code: '04',
          title: { tr: 'Hava kaynaklı riskler', en: 'Weather-driven risk' },
          body: {
            tr: 'Ani hava bozulmasında sahada hazır römorkör bulundurma ve tahliye desteği.',
            en: 'Keeping a tug on station and providing evacuation support when weather deteriorates suddenly.',
          },
        },
      ],
    },
    {
      type: 'steps',
      eyebrow: { tr: 'Müdahale akışı', en: 'Response flow' },
      title: { tr: 'İlk temastan kapanışa', en: 'From first contact to close-out' },
      tone: 'muted',
      items: [
        {
          title: { tr: 'İlk temas ve durum alımı', en: 'First contact and situation report' },
          body: {
            tr: 'Gemi kimliği, pozisyon, mürettebat durumu, makine ve dümen durumu, çevresel risk ve hava koşulu kayda alınır.',
            en: 'Vessel identity, position, crew status, machinery and steering condition, environmental risk and weather are recorded.',
          },
        },
        {
          title: { tr: 'Risk değerlendirmesi', en: 'Risk assessment' },
          body: {
            tr: 'Durumun kötüleşme hızı ve pozisyon riski değerlendirilir; müdahale önceliği belirlenir.',
            en: 'The rate at which the situation may deteriorate and the positional risk are assessed, setting response priority.',
          },
        },
        {
          title: { tr: 'Kaynak yönlendirme', en: 'Mobilisation' },
          body: {
            tr: 'Gereken çekme gücü ve ekipman belirlenip sahaya yönlendirilir; varış süresi taraflara bildirilir.',
            en: 'Required bollard pull and equipment are identified and dispatched, with ETA communicated to all parties.',
          },
        },
        {
          title: { tr: 'Otorite ve taraf bildirimi', en: 'Authority and party notification' },
          body: {
            tr: 'Liman otoritesi, sahil güvenlik, acente ve armatörle iletişim kurulur.',
            en: 'Contact is established with the port authority, coast guard, agent and owner.',
          },
        },
        {
          title: { tr: 'Saha operasyonu', en: 'On-scene operation' },
          body: {
            tr: 'Bağlantı kurulur, gemi kontrol altına alınır ve emniyetli demir yeri, liman veya tersaneye götürülür.',
            en: 'Connection is made, the vessel is brought under control and taken to a safe anchorage, port or yard.',
          },
        },
        {
          title: { tr: 'Raporlama ve kapanış', en: 'Reporting and close-out' },
          body: {
            tr: 'Zaman çizelgesi, alınan kararlar ve kullanılan kaynaklar raporlanır; ilgili taraflara dokümantasyon teslim edilir.',
            en: 'The timeline, decisions taken and resources used are reported, and documentation is handed over to the parties concerned.',
          },
        },
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: { tr: 'Acil durumda önce arayın', en: 'In an emergency, call first' },
      body: {
        tr: 'Formu doldurmak için beklemeyin. 7/24 operasyon hattımız açıktır; yazılı bilgi ilk temastan sonra tamamlanabilir. Dakikalar sonradan telafi edilemeyecek tek kaynaktır.',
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
            tr: 'Gemi adı, IMO numarası ve pozisyon başlamak için yeterlidir. Kalan bilgiler görüşme sırasında tamamlanır; eksik bilgi aramayı geciktirmemelidir.',
            en: 'Vessel name, IMO number and position are enough to start. The rest is completed during the call; missing detail should never delay the call itself.',
          },
        },
        {
          q: { tr: 'Kurtarma (salvage) hizmeti veriyor musunuz?', en: 'Do you provide salvage services?' },
          a: {
            tr: 'Hayır. Kapsamımız acil müdahale, emniyetli bölgeye çekme ve saha koordinasyonudur. Kurtarma sözleşmesi gerektiren operasyonlar için ilgili uzman kuruluşlara yönlendirme yaparız.',
            en: 'No. Our scope is emergency response, towing to a place of safety and on-scene coordination. For operations requiring a salvage contract, we refer you to specialist organisations.',
          },
        },
        {
          q: { tr: 'Türkiye dışındaki bir olaya müdahale ediyor musunuz?', en: 'Do you respond outside Türkiye?' },
          a: {
            tr: 'Koordinasyon ve kaynak yönlendirme desteği bölge fark etmeksizin verilebilir. Fiili saha müdahalesinin kapsamı ise konuma, mesafeye ve yerel yetkilendirmeye bağlıdır.',
            en: 'Coordination and mobilisation support can be provided regardless of region. The scope of physical on-scene response depends on location, distance and local authorisation.',
          },
        },
      ],
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['escortTowage', 'towage', 'marineServices'],
    },
  ],
}
