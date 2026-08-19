import type { PageContent } from '../blocks'

export const escortTowagePage: PageContent = {
  hero: {
    eyebrow: { tr: 'Deniz hizmetleri', en: 'Marine services' },
    title: {
      tr: 'Refakat hizmeti — hiçbir şey olmasın diye orada',
      en: 'Escort towage — there so that nothing happens',
    },
    lead: {
      tr: 'Refakat römorkörü, geminin gücüne katkı için değil; dümen veya makine kaybı ihtimaline karşı hazır bulunmak için oradadır. Değeri, çoğu zaman hiç kullanılmamasıyla ölçülür.',
      en: 'An escort tug is not there to add power; it is there in case steering or propulsion is lost. Its value is usually measured by never being needed.',
    },
    meta: [
      { term: { tr: 'Kullanım', en: 'Typical use' }, value: { tr: 'Boğaz · Kanal · Hassas yük', en: 'Straits · Canals · Sensitive cargo' } },
      { term: { tr: 'Hazırlık', en: 'Readiness' }, value: { tr: 'Aktif refakat', en: 'Active escort' } },
    ],
    image: 'harbour-aerial',
  },
  cta: 'assistance',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Neden refakat', en: 'Why escort' },
      title: { tr: 'Kısıtlı su yolunda karar süresi kısadır', en: 'In a restricted waterway, decision time is short' },
      body: {
        tr: [
          'Dar bir kanalda ya da yoğun trafiğe sahip bir boğazda dümen kaybı yaşandığında, düzeltici müdahale için kalan süre dakikalarla değil saniyelerle ölçülür. Refakat römorkörünün varlık nedeni tam olarak budur.',
          'Refakat, geminin arkasında veya bordasında belirlenmiş bir pozisyonda, bağlantı kurmaya hazır biçimde seyretmektir. Gerektiğinde frenleme ve yönlendirme kuvveti uygulayarak gemiyi kontrol altına alır.',
          'Hangi geçişte refakat gerektiği; gemi tipi, yük tipi, boyut, hava koşulu ve yerel otorite kurallarına göre belirlenir. Bazı geçişlerde zorunlu, bazılarında ise risk yönetimi tercihidir.',
        ],
        en: [
          'When steering is lost in a narrow channel or a busy strait, the time left for corrective action is measured in seconds rather than minutes. That is precisely why an escort tug exists.',
          'Escorting means running in a defined position astern or alongside, ready to connect. Where needed, the tug applies braking and steering forces to bring the vessel back under control.',
          'Whether a transit calls for an escort depends on vessel type, cargo, dimensions, weather and local authority rules. On some transits it is mandatory; on others it is a risk-management choice.',
        ],
      },
      photo: 'coaster-underway',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Ne zaman', en: 'When it applies' },
      title: { tr: 'Refakatin öne çıktığı durumlar', en: 'Situations where escort matters most' },
      columns: 2,
      items: [
        {
          code: '01',
          title: { tr: 'Boğaz ve kanal geçişleri', en: 'Strait and canal transits' },
          body: {
            tr: 'Trafik yoğunluğu, akıntı ve dönüş noktalarının bir araya geldiği geçişlerde manevra hatasının tolerans payı düşüktür.',
            en: 'Where traffic density, current and turning points combine, the margin for a manoeuvring error is small.',
          },
        },
        {
          code: '02',
          title: { tr: 'Hassas ve riskli yükler', en: 'Sensitive or high-risk cargoes' },
          body: {
            tr: 'Çevresel veya yangın riski taşıyan yüklerde, olası bir kontrol kaybının sonucu yalnızca gemiyle sınırlı kalmaz.',
            en: 'With cargoes carrying environmental or fire risk, the consequence of losing control is not confined to the vessel.',
          },
        },
        {
          code: '03',
          title: { tr: 'Büyük boyutlu gemiler', en: 'Large-dimension vessels' },
          body: {
            tr: 'Yüksek yanal yüzey alanı ve derin draft, rüzgâr ve akıntı etkisini belirgin biçimde artırır.',
            en: 'Large lateral windage and deep draft markedly increase exposure to wind and current.',
          },
        },
        {
          code: '04',
          title: { tr: 'Olumsuz hava koşulu', en: 'Adverse weather' },
          body: {
            tr: 'Kuvvetli rüzgâr ve düşük görüşte, planlı bir geçiş bile ek emniyet katmanı gerektirebilir.',
            en: 'In strong wind or poor visibility, even a routine transit can justify an added layer of safety.',
          },
        },
      ],
      tone: 'muted',
    },
    {
      type: 'callout',
      title: { tr: 'Refakat planı geçişten önce yapılır', en: 'The escort plan is made before the transit' },
      body: {
        tr: 'Refakat talebi, geçiş saatinden yeterli süre önce iletildiğinde römorkör pozisyonu, bağlantı yöntemi ve iletişim planı önceden mutabık kalınır. Son dakika taleplerinde uygunluk garanti edilemez.',
        en: 'When an escort request comes in with enough lead time, tug positioning, connection method and the communication plan are agreed in advance. For last-minute requests, availability cannot be guaranteed.',
      },
    },
    {
      type: 'photoband',
      image: 'harbour-aerial',
      height: 'short',
      caption: {
        tr: 'Kısıtlı su yolu yaklaşması — refakat kararı geçiş planlanırken verilir.',
        en: 'Approach to a restricted waterway — the escort decision is made while the transit is planned.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['towage', 'marineServices', 'salvage'],
    },
  ],
}
