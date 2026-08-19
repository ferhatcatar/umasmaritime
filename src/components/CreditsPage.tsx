import { Container, Section, SectionHeading } from './ui'
import { PageHero } from './PageHero'
import { creditedImages, images } from '@/content/images'
import type { Locale } from '@/content/site'

/**
 * Rapor bolum 13: gecici gorseller kullanildiginda kaynak seffafligi.
 * CC BY ve CC BY-SA lisansli gorseller icin atif hukuken zorunludur.
 * Sirket kendi fotografini koyup images.ts icindeki credit alanini silince
 * ilgili satir bu sayfadan otomatik kalkar.
 */
export function CreditsPage({ locale }: { locale: Locale }) {
  const credits = creditedImages()

  return (
    <>
      <PageHero
        locale={locale}
        pageKey="credits"
        eyebrow={locale === 'tr' ? 'Şeffaflık' : 'Transparency'}
        title={locale === 'tr' ? 'Görsel kaynakları ve lisanslar' : 'Image credits and licences'}
        lead={
          locale === 'tr'
            ? 'Sitedeki fotoğraflar şirketin kendi operasyon arşivi hazır olana kadar geçici olarak kullanılmaktadır. Her görselin kaynağı, sahibi ve lisansı aşağıda listelenmiştir.'
            : 'The photographs on this site are used on a temporary basis until the company’s own operational archive is ready. The source, author and licence of each image are listed below.'
        }
      />

      <Section tone="light">
        <Container>
          <SectionHeading
            eyebrow={locale === 'tr' ? 'Kaynak listesi' : 'Source list'}
            title={
              locale === 'tr'
                ? `${credits.length} görsel, Wikimedia Commons`
                : `${credits.length} images, Wikimedia Commons`
            }
            lead={
              locale === 'tr'
                ? 'Lisans metinleri Creative Commons tarafından yayımlanmıştır. Görsellerin kendi kullanım koşulları kaynak bağlantısında yer alır.'
                : 'Licence texts are published by Creative Commons. The terms for each image are available at its source link.'
            }
          />

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[46rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-navy-950/20 text-left">
                  <th className="eyebrow py-3 pr-6 font-medium text-navy-700">
                    {locale === 'tr' ? 'Görsel' : 'Image'}
                  </th>
                  <th className="eyebrow py-3 pr-6 font-medium text-navy-700">
                    {locale === 'tr' ? 'Sahibi' : 'Author'}
                  </th>
                  <th className="eyebrow py-3 pr-6 font-medium text-navy-700">
                    {locale === 'tr' ? 'Lisans' : 'Licence'}
                  </th>
                  <th className="eyebrow py-3 font-medium text-navy-700">
                    {locale === 'tr' ? 'Kaynak' : 'Source'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {credits.map(({ key, credit }) => (
                  <tr key={key} className="border-b border-navy-950/10 align-top">
                    <td className="py-4 pr-6">
                      <span className="font-medium text-navy-950">
                        {images[key as keyof typeof images].alt[locale]}
                      </span>
                      <span className="mt-1 block font-mono text-[0.6875rem] text-navy-950/40">{key}</span>
                    </td>
                    <td className="py-4 pr-6 text-navy-950/70">{credit.author}</td>
                    <td className="py-4 pr-6">
                      <span className="font-mono text-xs text-navy-950/70">{credit.license}</span>
                    </td>
                    <td className="py-4">
                      <a
                        href={credit.source}
                        rel="noopener noreferrer nofollow"
                        target="_blank"
                        className="link-underline text-navy-700"
                      >
                        Wikimedia Commons
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 border-l-2 border-navy-700 bg-navy-100/40 py-6 pl-6">
            <h2 className="text-base font-semibold text-navy-950">
              {locale === 'tr' ? 'Bu sayfa geçicidir' : 'This page is temporary'}
            </h2>
            <p className="mt-2 max-w-3xl text-[0.9375rem] leading-relaxed text-navy-950/70">
              {locale === 'tr'
                ? 'Şirketin kendi operasyon fotoğrafları yayına alındıkça buradaki kayıtlar kalkacak, sayfa kendiliğinden kısalacaktır.'
                : 'As the company’s own operational photographs go live, these entries fall away and the page shortens by itself.'}
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}
