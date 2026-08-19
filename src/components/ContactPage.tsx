import Link from 'next/link'
import { Container, Section, SectionHeading, Photo, Arrow } from './ui'
import { PageHero } from './PageHero'
import { href } from '@/lib/routes'
import { site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'

export function ContactPage({ locale }: { locale: Locale }) {
  const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

  const channels = [
    {
      code: '01',
      label: ui.emergencyLine[locale],
      title: locale === 'tr' ? 'Acil deniz desteği' : 'Urgent marine assistance',
      body:
        locale === 'tr'
          ? 'Makine arızası, yedeksiz kalma, karaya oturma veya acil römorkör ihtiyacı. Gün ve saat fark etmez — telefonla ulaşın.'
          : 'Machinery failure, loss of propulsion, grounding or an urgent tug requirement. Any day, any hour — call us.',
      value: site.contact.phone247,
      href: tel(site.contact.phone247),
      accent: true,
    },
    {
      code: '02',
      label: locale === 'tr' ? 'Genel iletişim' : 'General enquiries',
      title: locale === 'tr' ? 'Yük, tonaj ve tüm diğer konular' : 'Cargo, tonnage and everything else',
      body:
        locale === 'tr'
          ? 'Chartering talepleri, devam eden işler, ticari ve kurumsal konular. Mesajınız ilgili masaya aynı gün içinde yönlendirilir.'
          : 'Chartering enquiries, live business, commercial and corporate matters. Your message reaches the right desk the same day.',
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
  ]

  return (
    <>
      <PageHero
        locale={locale}
        pageKey="contact"
        eyebrow={locale === 'tr' ? 'İletişim' : 'Contact'}
        title={
          locale === 'tr'
            ? 'Acil durumda telefon, diğer her şey için tek adres'
            : 'The phone for emergencies, one address for everything else'
        }
        lead={
          locale === 'tr'
            ? 'Deniz desteği gerektiren durumlarda 7/24 operasyon hattımızı arayın. Chartering ve diğer tüm konular için kurumsal adresimize yazın; talebiniz aynı gün içinde ilgili masaya ulaşır.'
            : 'For situations needing marine assistance, call our 24/7 operations line. For chartering and everything else, write to our corporate address; your enquiry reaches the right desk the same day.'
        }
        meta={[
          { term: ui.emergencyLine[locale], value: site.contact.phone247 },
          { term: locale === 'tr' ? 'Ofis' : 'Office', value: `${site.address.district} / ${site.address.city}` },
        ]}
        image="turkish-port"
      />

      <Section tone="light">
        <Container>
          <div className="grid gap-px border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2">
            {channels.map((channel) => (
              <div
                key={channel.code}
                className={`flex flex-col p-8 lg:p-10 ${channel.accent ? 'bg-navy-950 text-white' : 'bg-offwhite'}`}
              >
                <span className={`eyebrow ${channel.accent ? 'text-signal' : 'text-navy-700/50'}`}>
                  {channel.code} · {channel.label}
                </span>
                <h2 className={`mt-4 text-xl font-semibold ${channel.accent ? 'text-white' : 'text-navy-950'}`}>
                  {channel.title}
                </h2>
                <p
                  className={`mt-2.5 flex-1 text-sm leading-relaxed ${
                    channel.accent ? 'text-navy-100/70' : 'text-navy-950/60'
                  }`}
                >
                  {channel.body}
                </p>
                <a
                  href={channel.href}
                  className={`mt-7 font-mono text-base transition-opacity hover:opacity-70 ${
                    channel.accent ? 'text-signal' : 'text-navy-700'
                  }`}
                >
                  {channel.value}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow={locale === 'tr' ? 'Ofis' : 'Office'}
                title={locale === 'tr' ? 'Nerede bulunuyoruz' : 'Where we are'}
              />
              <address className="mt-8 space-y-1 text-lg leading-relaxed text-navy-950/75 not-italic">
                <p className="font-semibold text-navy-950">{site.legalName}</p>
                <p>{site.address.street}</p>
                <p>
                  {site.address.postalCode} {site.address.district} / {site.address.city}
                </p>
                <p>{site.address.country}</p>
              </address>

              <dl className="mt-10 divide-y divide-navy-950/10 border-t border-navy-950/10 text-sm">
                <div className="flex justify-between gap-6 py-3.5">
                  <dt className="eyebrow pt-0.5 text-navy-700">{ui.phone[locale]}</dt>
                  <dd>
                    <a href={tel(site.contact.phone)} className="font-mono text-navy-950">
                      {site.contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-6 py-3.5">
                  <dt className="eyebrow pt-0.5 text-navy-700">{ui.whatsapp[locale]}</dt>
                  <dd>
                    <a
                      href={`https://wa.me/${site.contact.whatsapp}`}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="font-mono text-navy-950"
                    >
                      +{site.contact.whatsapp}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-6 py-3.5">
                  <dt className="eyebrow pt-0.5 text-navy-700">{ui.email[locale]}</dt>
                  <dd>
                    <a href={`mailto:${site.contact.email}`} className="text-navy-950">
                      {site.contact.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* TODO: Gercek adres netlesince buraya Google Maps embed konulabilir. */}
            <Photo
              image="harbour-aerial"
              locale={locale}
              ratio="aspect-[4/3]"
              className="self-start"
            />
          </div>
        </Container>
      </Section>

      <Section tone="navy">
        <Container>
          <SectionHeading
            tone="dark"
            eyebrow={locale === 'tr' ? 'Talep formları' : 'Request forms'}
            title={
              locale === 'tr'
                ? 'Yazılı bir talep göndermek istiyorsanız'
                : 'If you would rather send a written request'
            }
            lead={
              locale === 'tr'
                ? 'İş türüne göre ayrılmış formlar, ilk cevabın tahmin yerine değerlendirme olmasını sağlar.'
                : 'Forms split by type of business let our first reply be an assessment rather than a guess.'
            }
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            <Link
              href={href('requestCharter', locale)}
              className="group flex items-center justify-between gap-6 bg-white px-7 py-6 text-navy-950 transition-colors hover:bg-navy-100"
            >
              <span>
                <span className="block text-lg font-semibold">{ui.requestCharter[locale]}</span>
                <span className="mt-1 block text-sm text-navy-950/60">
                  {locale === 'tr' ? 'Yük · liman · laycan' : 'Cargo · ports · laycan'}
                </span>
              </span>
              <Arrow className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
            <Link
              href={href('marineAssistance', locale)}
              className="group flex items-center justify-between gap-6 bg-signal px-7 py-6 text-navy-950 transition-colors hover:bg-signal-dark hover:text-white"
            >
              <span>
                <span className="block text-lg font-semibold">{ui.marineAssistance[locale]}</span>
                <span className="mt-1 block text-sm opacity-70">
                  {locale === 'tr' ? 'Gemi · pozisyon · durum' : 'Vessel · position · condition'}
                </span>
              </span>
              <Arrow className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  )
}
