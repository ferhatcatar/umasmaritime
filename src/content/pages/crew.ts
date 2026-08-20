import type { PageContent } from '../blocks'

export const crewPage: PageContent = {
  hero: {
    eyebrow: { tr: 'Hizmet 02', en: 'Service 02' },
    title: {
      tr: 'Tekneyi tanıyan, belgesi geçerli ekip',
      en: 'Crew who know the boat and hold valid papers',
    },
    lead: {
      tr: 'Kaptan, makinist, mürettebat ve aşçı temini. Sezonluk, sefer bazlı veya gün bazlı çalışırız; kim gelirse gelsin belgeleri ve deneyimi önceden doğrulanmış olur.',
      en: 'Masters, engineers, deckhands and cooks. We work by season, by passage or by the day, and whoever comes aboard has had their papers and experience verified beforehand.',
    },
    image: 'yacht-bow-sail',
    meta: [
      { term: { tr: 'Görevler', en: 'Positions' }, value: { tr: 'Kaptan · Makinist · Mürettebat', en: 'Master · Engineer · Deckhand' } },
      { term: { tr: 'Süre', en: 'Duration' }, value: { tr: 'Gün · Sefer · Sezon', en: 'Day · Passage · Season' } },
      { term: { tr: 'Doğrulama', en: 'Verification' }, value: { tr: 'Belge ve deneyim', en: 'Papers and experience' } },
    ],
  },
  cta: 'quote',
  blocks: [
    {
      type: 'prose',
      eyebrow: { tr: 'Yaklaşım', en: 'Approach' },
      title: { tr: 'İsim listesi göndermiyoruz', en: 'We do not send a list of names' },
      body: {
        tr: [
          'Bir tekneye personel bulmak zor değildir; o tekneye uygun personel bulmak zordur. Otuz metrelik bir motor yatta rahat çalışan bir kaptan, ahşap bir gulette aynı rahatlıkta olmayabilir.',
          'Bu yüzden önce tekneyi ve beklentiyi konuşuruz: boy, tip, çalışma bölgesi, misafir var mı, sezon boyunca mı yoksa tek sefer mi. Sonra buna uygun kişiyi ararız.',
          'Yeterlik belgesi, sağlık raporu, deneyim kayıtları ve varsa referanslar sahaya çıkmadan önce doğrulanır. Belgesi eksik kimseyi tekneye göndermeyiz — bu hem sizin sigortanız hem bizim işimiz açısından tartışmaya kapalıdır.',
        ],
        en: [
          'Finding someone for a boat is not hard; finding someone right for that boat is. A skipper entirely at home on a thirty-metre motor yacht may not be on a timber gulet.',
          'So we start with the boat and the expectation: length, type, area of operation, guests aboard or not, a full season or a single passage. Then we look for the person who fits.',
          'Certificates of competency, medical fitness, service records and references are verified before anyone goes aboard. We do not put someone on a boat with incomplete papers — that is not open to discussion, for your insurance or for our work.',
        ],
      },
      photo: 'yacht-boarding',
      photoSide: 'left',
    },
    {
      type: 'grid',
      eyebrow: { tr: 'Görevler', en: 'Positions' },
      title: { tr: 'Temin ettiğimiz pozisyonlar', en: 'Positions we supply' },
      columns: 2,
      tone: 'muted',
      items: [
        {
          code: 'CPT',
          title: { tr: 'Kaptan', en: 'Master / Skipper' },
          body: {
            tr: 'Amatör ve profesyonel yeterlik belgeli kaptanlar; tekne boyu ve çalışma bölgesine uygun yetki aranır.',
            en: 'Skippers with the appropriate certificate for the vessel’s length and area of operation.',
          },
        },
        {
          code: 'ENG',
          title: { tr: 'Makinist', en: 'Engineer' },
          body: {
            tr: 'Ana makine, jeneratör ve yardımcı sistemlerden sorumlu; uzun seferlerde ve büyük teknelerde gerekir.',
            en: 'Responsible for main engine, generator and auxiliaries; needed on longer passages and larger boats.',
          },
        },
        {
          code: 'DCK',
          title: { tr: 'Mürettebat / Güverte', en: 'Deckhand' },
          body: {
            tr: 'Bağlama, manevra, güverte bakımı ve misafir hizmeti; sezonluk çalışmada en çok istenen pozisyon.',
            en: 'Mooring, manoeuvres, deck care and guest service; the most requested position for season work.',
          },
        },
        {
          code: 'CK',
          title: { tr: 'Aşçı', en: 'Cook' },
          body: {
            tr: 'Misafirli seferlerde ve uzun süreli kullanımlarda; tekne mutfağında çalışma deneyimi aranır.',
            en: 'For guest passages and extended use; galley experience aboard is required.',
          },
        },
      ],
    },
    {
      type: 'datalist',
      eyebrow: { tr: 'Kapsam', en: 'Scope' },
      title: { tr: 'Ne yapıyoruz, ne yapmıyoruz', en: 'What we do and what we do not' },
      lead: {
        tr: 'Sınırı baştan çizmek, sonradan yaşanacak yanlış anlamayı ortadan kaldırır.',
        en: 'Drawing the line at the outset removes the misunderstanding that would otherwise come later.',
      },
      items: [
        {
          term: { tr: 'Yapıyoruz', en: 'We do' },
          value: {
            tr: 'Belirli bir tekne ve belirli bir süre için personel temini; belge ve deneyim doğrulaması; vardiya ve devir planlaması.',
            en: 'Supplying personnel for a named vessel and a defined period; verifying papers and experience; planning watches and handovers.',
          },
        },
        {
          term: { tr: 'Yapıyoruz', en: 'We do' },
          value: {
            tr: 'Sezon boyunca aynı ekibin sürekliliği; birinin ayrılması durumunda yerine ikame bulma.',
            en: 'Keeping the same crew through a season and finding a replacement if someone leaves.',
          },
        },
        {
          term: { tr: 'Yapmıyoruz', en: 'We do not' },
          value: {
            tr: 'Denizcilik eğitimi ve sertifika kursu vermiyoruz; yeterlik belgesi düzenleyen bir kuruluş değiliz.',
            en: 'We do not run maritime training or certification courses; we are not an awarding body.',
          },
        },
        {
          term: { tr: 'Yapmıyoruz', en: 'We do not' },
          value: {
            tr: 'Ticari gemi mürettebatı ve uzun yol gemi adamı temini kapsamımız dışındadır.',
            en: 'Manning for merchant vessels and deep-sea seafarers is outside our scope.',
          },
        },
      ],
    },
    {
      type: 'photoband',
      image: 'yachts-moored',
      height: 'short',
      caption: {
        tr: 'Sezon başlamadan kurulan kadro, sezon içinde aranan kadrodan iyidir.',
        en: 'A crew put together before the season beats one hunted for during it.',
      },
    },
    {
      type: 'callout',
      title: { tr: 'Sezonluk çalışacaksanız erken konuşalım', en: 'If you need crew for a season, talk to us early' },
      body: {
        tr: 'İyi mürettebat mayıs ayında bulunmaz; kış aylarında bağlanır. Sezon planınız belliyse şubat–mart döneminde konuşmak, hem seçeneği hem fiyatı lehinize çevirir.',
        en: 'Good crew are not found in May; they are engaged over the winter. If your season is planned, talking in February or March works in your favour on both choice and price.',
      },
    },
    {
      type: 'related',
      title: { tr: 'İlgili hizmetler', en: 'Related services' },
      keys: ['delivery', 'maintenance', 'contact'],
    },
  ],
}
