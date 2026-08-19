import Link from 'next/link'
import { Container, Arrow } from './ui'
import { href } from '@/lib/routes'
import { ui } from '@/content/ui'
import { site, type Locale } from '@/content/site'

/**
 * Rapor bolum 10: genel iletisim formu degil, is turune gore ayrilmis talep.
 * Hizmet sayfalarinin altinda bu bant kullanilir.
 */
export function CtaBand({
  locale,
  variant = 'charter',
}: {
  locale: Locale
  variant?: 'charter' | 'assistance'
}) {
  const isCharter = variant === 'charter'

  return (
    <section className="bg-navy-900 py-16 text-white sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-navy-300">
              {isCharter ? (locale === 'tr' ? 'Sonraki adım' : 'Next step') : ui.emergencyLine[locale]}
            </p>
            <h2 className="mt-4 text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
              {isCharter
                ? locale === 'tr'
                  ? 'Yükünüzü anlatın, tonaj alternatiflerini birlikte değerlendirelim.'
                  : 'Tell us about the cargo and we will work through the tonnage options with you.'
                : locale === 'tr'
                  ? 'Acil bir durum varsa formu beklemeyin — doğrudan arayın.'
                  : 'If the situation is urgent, do not wait for the form — call us.'}
            </h2>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            {isCharter ? (
              <>
                <Link
                  href={href('requestCharter', locale)}
                  className="group inline-flex items-center justify-between gap-6 bg-white px-6 py-4 text-sm font-medium text-navy-950 transition-colors hover:bg-navy-100"
                >
                  {ui.requestCharter[locale]}
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href={href('contact', locale)}
                  className="group inline-flex items-center justify-between gap-6 border border-white/25 px-6 py-4 text-sm font-medium transition-colors hover:border-white/60"
                >
                  {ui.contactUs[locale]}
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </>
            ) : (
              <>
                <a
                  href={`tel:${site.contact.phone247.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-between gap-6 bg-signal px-6 py-4 font-mono text-sm font-semibold text-navy-950 transition-colors hover:bg-signal-dark hover:text-white"
                >
                  {site.contact.phone247}
                </a>
                <Link
                  href={href('marineAssistance', locale)}
                  className="group inline-flex items-center justify-between gap-6 border border-white/25 px-6 py-4 text-sm font-medium transition-colors hover:border-white/60"
                >
                  {ui.marineAssistance[locale]}
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
