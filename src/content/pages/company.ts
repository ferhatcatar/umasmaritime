import type { PageContent } from '../blocks'

export const companyPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Kurumsal', en: 'Company' },
    title: {
      tr: 'Denizcilik işi, sözünüzün ne kadar dayandığıyla ölçülür',
      en: 'Maritime work is measured by how well your word holds',
    },
    lead: {
      tr: 'Refakat, yedekleme, deneme testleri, personel temini ve acil müdahale hizmetlerini tek operasyon disipliniyle yürüten bir denizcilik firmasıyız. İşimizin özü, verdiğimiz saatte doğru römorkörün doğru yerde olmasıdır.',
      en: 'We are a maritime company running escort, towage, trials, crew supply and emergency response under one operating discipline. At the core of the work is having the right tug in the right place at the hour we promised.',
    },
    image: 'turkish-port',
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Kim olduğumuz', en: 'Who we are' },
      title: { tr: 'Türkiye merkezli, uluslararası çalışan bir operasyon ekibi', en: 'A Türkiye-based operations team working internationally' },
      body: {
        tr: [
          // TODO: Sirket gecmisi netlestiginde bu paragraf gercek bilgilerle degistirilmeli.
          'Marmara ve boğazlar hattında yerleşik, Türkiye kıyıları ile Karadeniz ve Akdeniz havzasında çalışan bir denizcilik firmasıyız. Ekibimiz operasyon masası, saha koordinasyonu ve personel yönetimi olmak üzere üç ana fonksiyondan oluşur.',
          'Römorkör işi, taahhüt ile saha arasındaki mesafenin kapatılmasıdır. Bir geçişe refakat sözü verildiyse römorkörün o saatte, o pozisyonda ve o güçte olması gerekir; ara çözüm yoktur.',
          'Bu nedenle çalışma biçimimiz basittir: baştan gerçekçi konuş, yazılı kayıt tut, sorun büyümeden haber ver.',
        ],
        en: [
          'We are a maritime company based on the Marmara and straits corridor, working along the Turkish coastline and across the Black Sea and Mediterranean basins. The team is built around three functions: the operations desk, field coordination and crew management.',
          'Tug work is about closing the distance between a promise and the field. If an escort has been committed for a transit, the tug must be there at that hour, in that position, with that pull. There is no partial version.',
          'So our way of working is simple: be realistic from the start, keep everything on the record, and raise a problem before it grows.',
        ],
      },
      photo: 'turkish-terminal',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Çalışma ilkelerimiz', en: 'How we work' },
      title: { tr: 'Dört ilke, her dosyada aynı', en: 'Four principles, applied to every file' },
      columns: 2,
      tone: 'muted',
      items: [
        {
          code: '01',
          title: { tr: 'Gerçekçi taahhüt', en: 'Realistic commitment' },
          body: {
            tr: 'Tutulamayacak bir tarih ya da seviye vermeyiz. İşi almak için verilen iyimser söz, sonradan iki tarafı da zarara sokar.',
            en: 'We do not give a date or a level we cannot hold. An optimistic promise made to win the job costs both sides later.',
          },
        },
        {
          code: '02',
          title: { tr: 'Yazılı kayıt', en: 'Everything on the record' },
          body: {
            tr: 'Mutabakatlar recap ve yazışmayla kayıt altına alınır. Sözlü anlaşma, ihtilaf anında kimseyi korumaz.',
            en: 'Agreements are captured in recaps and correspondence. A verbal understanding protects nobody when a dispute arises.',
          },
        },
        {
          code: '03',
          title: { tr: 'Erken uyarı', en: 'Early warning' },
          body: {
            tr: 'Gecikme, hasar veya sapma ihtimali belirdiğinde beklemeyiz. Kötü haber, geç geldiğinde daha pahalıdır.',
            en: 'When a delay, damage or deviation becomes likely, we do not wait. Bad news gets more expensive the later it arrives.',
          },
        },
        {
          code: '04',
          title: { tr: 'Tek sorumlu', en: 'A named owner' },
          body: {
            tr: 'Her dosyanın adı belli bir sorumlusu vardır. Muhatap değişikliğinde bilgi kaybı yaşanmaz.',
            en: 'Every file has a named owner, so information is not lost when the point of contact changes.',
          },
        },
      ],
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Yetkinlik alanları', en: 'Capabilities' },
      title: { tr: 'Hangi işi hangi disiplinle yürütüyoruz', en: 'The discipline behind each service line' },
      items: [
        {
          term: { tr: 'Refakat ve çekme', en: 'Escort and towage' },
          value: {
            tr: 'Geçiş planlaması, bollard pull hesabı, halat donanımı, tow survey ve sefer takibi.',
            en: 'Transit planning, bollard pull calculation, towline rigging, tow survey and voyage monitoring.',
          },
        },
        {
          term: { tr: 'Deneme testleri', en: 'Trials and testing' },
          value: {
            tr: 'Bollard pull test düzeneği, ölçüm, gemi deneme seferi organizasyonu ve klas katılımı.',
            en: 'Bollard pull test set-up, measurement, sea trial organisation and class attendance.',
          },
        },
        {
          term: { tr: 'Personel', en: 'Crewing' },
          value: {
            tr: 'Belge doğrulama, STCW uyumu, vardiya planlama ve yedekleme.',
            en: 'Certificate verification, STCW compliance, watch planning and cover.',
          },
        },
        {
          term: { tr: 'Acil müdahale koordinasyonu', en: 'Emergency coordination' },
          value: {
            tr: 'Kaynak yönlendirme, liman otoritesi ve acente iletişimi, 7/24 nöbet.',
            en: 'Mobilisation, port authority and agency liaison, 24/7 duty cover.',
          },
        },
      ],
    },
    {
      type: 'callout',
      title: { tr: 'Rolümüz konusunda şeffaflık', en: 'Transparency about our role' },
      body: {
        tr: 'Hangi işte doğrudan operasyonu yürüttüğümüzü, hangi işte koordinasyon sağladığımızı baştan yazılı olarak belirtiriz. Sahip olmadığımız bir filoyu ya da üstlenmediğimiz bir sıfatı ima etmeyiz; kurtarma (salvage) hizmeti vermiyoruz.',
        en: 'We state in writing, at the outset, where we run the operation directly and where we provide coordination. We do not imply a fleet we do not own or a capacity we have not assumed, and we do not provide salvage services.',
      },
    },
    {
      type: 'photoband',
      image: 'turkish-terminal',
      height: 'short',
      caption: {
        tr: 'Türk limanlarında yerleşik ağ — acente, römorkör ve terminal ilişkileri kuruludur.',
        en: 'An established network in Turkish ports — agency, tug and terminal relationships are in place.',
      },
    },
    {
      type: 'related',
      title: { tr: 'Devamı', en: 'Continue' },
      keys: ['operations', 'operatingAreas', 'contact'],
    },
  ],
}
