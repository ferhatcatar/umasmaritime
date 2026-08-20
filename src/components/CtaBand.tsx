import Link from 'next/link'
import { Container, Arrow } from './ui'
import { href } from '@/lib/routes'
import { ui } from '@/content/ui'
import { site, type Locale } from '@/content/site'

/** Hizmet sayfalarinin altinda duran tek kapanis bandi. */
export function CtaBand({ locale }: { locale: Locale }) {
  return (
    <section className="bg-navy-900 py-16 text-white sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow text-navy-300">{locale === 'tr' ? 'Sonraki adım' : 'Next step'}</p>
            <h2 className="mt-4 text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
              {locale === 'tr'
                ? 'Teknenizi ve planınızı anlatın, gerçekçi bir süre ve fiyat verelim.'
                : 'Tell us about the boat and the plan, and we will give you a realistic duration and price.'}
            </h2>
            <p className="mt-3 text-sm text-white/55">
              {locale === 'tr'
                ? 'Tekne bilgisi, güzergâh ve tarih elimizde olduğunda ilk cevabımız tahmin değil, değerlendirme olur.'
                : 'With the vessel details, route and dates in hand, our first reply is an assessment rather than a guess.'}
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={href('serviceRequest', locale)}
              className="group inline-flex items-center justify-between gap-6 bg-white px-6 py-4 text-sm font-medium text-navy-950 transition-colors hover:bg-navy-100"
            >
              {ui.requestQuote[locale]}
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={`mailto:${site.contact.email}`}
              className="group inline-flex items-center justify-between gap-6 border border-white/25 px-6 py-4 text-sm font-medium transition-colors hover:border-white/60"
            >
              {site.contact.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
