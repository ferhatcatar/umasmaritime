import type { PageContent } from '../blocks'

export const companyPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Kurumsal', en: 'Company' },
    title: {
      tr: 'Tekneniz emanet edildiğinde, emanet gibi davranılır',
      en: 'When a boat is entrusted to us, she is treated as such',
    },
    lead: {
      tr: 'Yat transferi, personel temini ve makine bakım-revizyon hizmetlerini tek elden yürüten bir denizcilik firmasıyız. Ege, Akdeniz ve Marmara kıyılarında çalışıyoruz.',
      en: 'We are a marine company running yacht delivery, crew supply and engine servicing and overhaul under one roof, working along the Aegean, Mediterranean and Marmara coasts.',
    },
    image: 'marina-aerial-tr',
    meta: [
      { term: { tr: 'Kapsam', en: 'Coverage' }, value: { tr: 'Ege · Akdeniz · Marmara', en: 'Aegean · Med · Marmara' } },
      { term: { tr: 'Hizmet hatları', en: 'Service lines' }, value: { tr: 'Transfer · Personel · Revizyon', en: 'Delivery · Crew · Overhaul' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Kim olduğumuz', en: 'Who we are' },
      title: { tr: 'Üç iş, tek sorumluluk', en: 'Three services, one responsibility' },
      body: {
        tr: [
          'Bir yat sahibinin karşılaştığı işler genelde birbirinden kopuktur: transferi bir ekip yapar, bakımı başka biri üstlenir, mürettebatı üçüncü bir yerden bulursunuz. Arada kalan boşluklar da tekne sahibinin problemi olur.',
          'Biz bu üçünü tek elde topluyoruz. Transferi yapan ekip, teknenin bakım geçmişini biliyor; bakımı yapan kişi, teknenin nasıl kullanıldığını görüyor. Bilgi bir yerde birikiyor.',
          'Ölçeğimiz küçük ve bunu saklamıyoruz. Kaldıramayacağımız işi almıyor, yapamayacağımız tarihi vermiyoruz. Kapsamımız dışındaki işlerde doğru adresi söylemek de hizmetin parçası.',
        ],
        en: [
          'The jobs a yacht owner faces are usually disconnected: one crew does the delivery, someone else handles maintenance, the crew comes from a third place. The gaps between them become the owner’s problem.',
          'We bring the three together. The crew running the delivery knows the maintenance history; the person doing the maintenance sees how she is used. The knowledge accumulates in one place.',
          'We are small and we do not hide it. We do not take work we cannot carry or give dates we cannot keep. Pointing you to the right address for work outside our scope is part of the service too.',
        ],
      },
      photo: 'marina-tr',
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Çalışma biçimi', en: 'How we work' },
      title: { tr: 'Her işte geçerli dört kural', en: 'Four rules that apply to every job' },
      tone: 'muted',
      items: [
        {
          term: { tr: 'Yazılı teklif', en: 'Written quotation' },
          value: {
            tr: 'Kapsam, süre ve bedel işe başlamadan yazılı olarak belirlenir. Sözlü mutabakatla iş başlamaz.',
            en: 'Scope, duration and price are agreed in writing before work starts. Nothing begins on a verbal understanding.',
          },
        },
        {
          term: { tr: 'Onaysız iş yok', en: 'No unapproved work' },
          value: {
            tr: 'İş sırasında ortaya çıkan ek kalemler ayrıca sorulur; onaylanmayan hiçbir kalem faturaya girmez.',
            en: 'Anything discovered mid-job is raised separately; nothing unapproved reaches the invoice.',
          },
        },
        {
          term: { tr: 'Fotoğraflı kayıt', en: 'Photographic record' },
          value: {
            tr: 'Yapılan iş fotoğrafla belgelenir. Siz teknede olsanız da olmasanız da aynı rapor iletilir.',
            en: 'Work is documented with photographs. The same report is issued whether or not you were aboard.',
          },
        },
        {
          term: { tr: 'Gerçekçi tarih', en: 'Realistic dates' },
          value: {
            tr: 'Hava beklenmesi gerekiyorsa beklenir. İşi almak için verilen iyimser tarih, iki tarafı da zarara sokar.',
            en: 'If weather has to be waited out, it is waited out. An optimistic date given to win the job costs both sides.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'bay-aerial',
      caption: {
        tr: 'Ege, Akdeniz ve Marmara kıyılarında çalışıyoruz — bildiğimiz sular, bildiğimiz marinalar.',
        en: 'We work the Aegean, Mediterranean and Marmara coasts — waters we know, marinas we know.',
      },
    },
    {
      type: 'callout',
      title: { tr: 'Kapsam konusunda net olalım', en: 'Let us be clear about scope' },
      body: {
        tr: 'Yat transferi, personel temini ve makine bakım-revizyon işleri yapıyoruz. Gövde onarımı, boya ve kaplama işleri ile büyük tadilat kapsamımız dışındadır; bu işlerde uygun tersaneye yönlendirir, isterseniz süreci sizin adınıza takip ederiz. Denizcilik eğitimi ve sertifika kursu vermiyoruz.',
        en: 'We provide yacht delivery, crew supply and engine servicing and overhaul. Hull repair, paint and coating work and major refit fall outside our scope; we refer you to a suitable yard and, if you wish, follow the job on your behalf. We do not run maritime training or certification courses.',
      },
    },
    {
      type: 'related',
      title: { tr: 'Devamı', en: 'Continue' },
      keys: ['delivery', 'operations', 'contact'],
    },
  ],
}
