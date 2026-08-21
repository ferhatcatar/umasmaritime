import Link from 'next/link'
import { Container, Section, SectionHeading, Photo, Arrow, DataList } from './ui'
import { PageHero } from './PageHero'
import { href } from '@/lib/routes'
import { site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'
import { coverage } from '@/content/taxonomy'

const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

export function ContactPage({ locale }: { locale: Locale }) {
  const channels = [
    {
      code: '01',
      label: locale === 'tr' ? 'Telefon' : 'Phone',
      title: locale === 'tr' ? 'Konuşmak daha hızlıysa arayın' : 'If talking is quicker, call',
      body:
        locale === 'tr'
          ? 'Tekne durumu, tarih ve güzergâh çoğu zaman beş dakikalık bir görüşmede netleşir. Yazışmayı sonra tamamlarız.'
          : 'Vessel condition, dates and route usually become clear in a five-minute call. The paperwork can follow.',
      value: site.contact.phone,
      href: tel(site.contact.phone),
      accent: true,
    },
    {
      code: '02',
      label: locale === 'tr' ? 'E-posta' : 'Email',
      title: locale === 'tr' ? 'Yazılı gelsin, kayda geçsin' : 'Put it in writing',
      body:
        locale === 'tr'
          ? 'Transfer, personel ve bakım talepleri ile ticari ve kurumsal konular. Mesajınız ekibin tamamına ulaşır; biri görmezse diğeri cevaplar.'
          : 'Delivery, crew and maintenance enquiries, plus commercial matters. Your message reaches the whole team; if one of us misses it, another replies.',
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
            ? 'Teknenizi anlatın, gerisini konuşalım'
            : 'Tell us about the boat and we will take it from there'
        }
        lead={
          locale === 'tr'
            ? 'Transfer, personel ve bakım talepleriniz için doğrudan yazın veya arayın. Tekne bilgisi ve tarihle geldiğinizde aynı gün içinde dönüş yaparız.'
            : 'Write or call directly for delivery, crew and maintenance enquiries. Come with the vessel details and dates and we will reply the same day.'
        }
        image="story-company"
        meta={[
          { term: locale === 'tr' ? 'Kapsam' : 'Coverage', value: locale === 'tr' ? 'Ege · Akdeniz · Marmara' : 'Aegean · Med · Marmara' },
          { term: locale === 'tr' ? 'E-posta' : 'Email', value: site.contact.email },
        ]}
      />

      <Section tone="light">
        <Container>
          <SectionHeading
            eyebrow={locale === 'tr' ? 'Kanallar' : 'Channels'}
            title={locale === 'tr' ? 'İki yol, aynı ekip' : 'Two routes, the same team'}
            lead={
              locale === 'tr'
                ? 'Gelen her mesaj ekibin tamamının gördüğü tek kutuya düşer. İş türüne göre ayrı adres ezberlemenize gerek yok.'
                : 'Every message lands in one inbox the whole team sees. There is no separate address to remember for each kind of job.'
            }
          />

          <div className="mt-14 grid gap-px border border-navy-950/10 bg-navy-950/10 md:grid-cols-2">
            {channels.map((ch) => (
              <a
                key={ch.code}
                href={ch.href}
                className={`group flex flex-col p-8 transition-colors lg:p-10 ${
                  ch.accent ? 'bg-navy-950 text-white hover:bg-navy-900' : 'bg-offwhite hover:bg-white'
                }`}
              >
                <span className={`eyebrow ${ch.accent ? 'text-signal' : 'text-navy-700/50'}`}>
                  {ch.code} — {ch.label}
                </span>
                <h3 className={`mt-5 text-xl font-semibold tracking-tight ${ch.accent ? 'text-white' : 'text-navy-950'}`}>
                  {ch.title}
                </h3>
                <p className={`mt-3 flex-1 text-sm leading-relaxed ${ch.accent ? 'text-navy-100/70' : 'text-navy-950/60'}`}>
                  {ch.body}
                </p>
                <span
                  className={`mt-7 font-mono text-base tracking-wide ${ch.accent ? 'text-signal' : 'text-navy-700'}`}
                >
                  {ch.value}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow={locale === 'tr' ? 'Ofis' : 'Office'}
                title={locale === 'tr' ? 'Nerede bulunuyoruz' : 'Where we are'}
              />
              <address className="mt-8 text-base leading-relaxed text-navy-950/75 not-italic">
                <strong className="font-semibold text-navy-950">{site.legalName}</strong>
                <br />
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.district} / {site.address.city}
                <br />
                {site.address.country}
              </address>

              <div className="mt-8 border-t border-navy-950/10">
                <DataList
                  items={[
                    { term: locale === 'tr' ? 'Telefon' : 'Phone', value: site.contact.phone },
                    ...(site.contact.whatsapp
                      ? [{ term: 'WhatsApp', value: `+${site.contact.whatsapp}` }]
                      : []),
                    { term: locale === 'tr' ? 'E-posta' : 'Email', value: site.contact.email },
                    { term: locale === 'tr' ? 'Çalışma alanı' : 'Area', value: coverage[locale] },
                  ]}
                />
              </div>
            </div>

            {/* TODO: Adres netlesince buraya Google Maps embed konulabilir. */}
            <Photo image="hero-company" locale={locale} ratio="aspect-[4/3]" className="self-start" />
          </div>
        </Container>
      </Section>

      <Section tone="navy">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <SectionHeading
              eyebrow={locale === 'tr' ? 'Teklif formu' : 'Quote form'}
              tone="dark"
              title={
                locale === 'tr'
                  ? 'Yazılı bir teklif istiyorsanız'
                  : 'If you would rather have it in writing'
              }
              lead={
                locale === 'tr'
                  ? 'Tekne bilgisi, güzergâh ve tarihi soran form, ilk cevabın tahmin yerine değerlendirme olmasını sağlar.'
                  : 'A form that asks for vessel details, route and dates makes the first reply an assessment rather than a guess.'
              }
            />
            <div className="flex items-end">
              <Link
                href={href('serviceRequest', locale)}
                className="group inline-flex w-full items-center justify-between gap-6 bg-white px-6 py-5 text-navy-950 transition-colors hover:bg-navy-100"
              >
                <span>
                  <span className="block font-medium">{ui.requestQuote[locale]}</span>
                  <span className="mt-1 block text-xs text-navy-950/55">
                    {locale === 'tr' ? 'Tekne · güzergâh · tarih' : 'Vessel · route · dates'}
                  </span>
                </span>
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
