import Link from 'next/link'
import { href, menuGroup, routes } from '@/lib/routes'
import { site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'
import { Arrow } from './ui'
import { Logo } from './Logo'

export function Footer({ locale }: { locale: Locale }) {
  const year = 2026 // TODO: yayindayken new Date().getFullYear() ile degistirilebilir
  const other: Locale = locale === 'tr' ? 'en' : 'tr'

  return (
    <footer className="bg-navy-950 text-white">
      {/* Kapanis CTA - rapor bolum 9/09 */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-[110rem] gap-px px-6 sm:px-8 lg:grid-cols-2 lg:px-12">
          <Link
            href={href('serviceRequest', locale)}
            className="group flex items-center justify-between gap-6 border-b border-white/10 py-12 lg:border-b-0 lg:border-r lg:pr-12"
          >
            <span>
              <span className="eyebrow text-navy-300">01</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight sm:text-3xl">
                {ui.requestQuote[locale]}
              </span>
              <span className="mt-2 block max-w-md text-sm text-white/55">
                {locale === 'tr'
                  ? 'Tekne bilgisi, güzergâh ve tarih ile gerçekçi bir teklif alın.'
                  : 'Send vessel details, route and dates for a realistic quotation.'}
              </span>
            </span>
            <Arrow className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>

          <Link
            href={href('contact', locale)}
            className="group flex items-center justify-between gap-6 py-12 lg:pl-12"
          >
            <span>
              <span className="eyebrow text-signal">02</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight sm:text-3xl">
                {ui.contactUs[locale]}
              </span>
              <span className="mt-2 block max-w-md text-sm text-white/55">
                {locale === 'tr'
                  ? 'Sorunuz varsa doğrudan yazın; ticari bir talep olmasa da cevap veririz.'
                  : 'If you have a question, write directly; we answer even without a commercial enquiry.'}
              </span>
            </span>
            <Arrow className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[110rem] px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo locale={locale} inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">{site.tagline[locale]}</p>
            <p className="mt-6 text-xs leading-relaxed text-white/35">{ui.footerNote[locale]}</p>
          </div>

          <FooterColumn title={ui.services[locale]} keys={menuGroup('services')} locale={locale} />
          <FooterColumn
            title={locale === 'tr' ? 'Şirket' : 'Company'}
            keys={[...menuGroup('top'), ...menuGroup('company')]}
            locale={locale}
          />

          <div>
            <p className="eyebrow text-navy-300">{ui.contactUs[locale]}</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <span className="block text-xs text-white/40">{locale === 'tr' ? 'Telefon' : 'Phone'}</span>
                <a href={`tel:${site.contact.phone247.replace(/\s/g, '')}`} className="font-mono text-white transition-opacity hover:opacity-70">
                  {site.contact.phone247}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="text-white/70 transition-colors hover:text-white">
                  {site.contact.email}
                </a>
              </li>
              <li className="pt-2 text-white/50">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.district} / {site.address.city}
                <br />
                {site.address.country}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. {ui.rights[locale]}
          </p>
          <div className="flex items-center gap-5">
            <Link href={href('credits', locale)} className="transition-colors hover:text-white">
              {routes.credits.nav[locale]}
            </Link>
            {site.social.linkedin && (
              <a href={site.social.linkedin} className="transition-colors hover:text-white" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} className="transition-colors hover:text-white" rel="noopener noreferrer">
                Instagram
              </a>
            )}
            <Link href={href('home', other)} hrefLang={other} className="font-mono tracking-[0.18em] uppercase transition-colors hover:text-white">
              {other}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  keys,
  locale,
}: {
  title: string
  keys: (keyof typeof routes)[]
  locale: Locale
}) {
  return (
    <div>
      <p className="eyebrow text-navy-300">{title}</p>
      <ul className="mt-5 space-y-2.5 text-sm">
        {keys.map((key) => (
          <li key={key}>
            <Link href={href(key, locale)} className="text-white/65 transition-colors hover:text-white">
              {routes[key].nav[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
