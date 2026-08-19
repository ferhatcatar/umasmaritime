import Link from 'next/link'
import { Container, Section, SectionHeading, Eyebrow, Photo, PhotoCaption, Arrow, StatRow } from './ui'
import { CtaBand } from './CtaBand'
import { href } from '@/lib/routes'
import { site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'
import { home } from '@/content/pages/home'
import { services, cargoes, operatingAreas, towageOperations } from '@/content/taxonomy'

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <WhatWeDo locale={locale} />
      <Coverage locale={locale} />
      <Cargoes locale={locale} />
      <CharteringProcess locale={locale} />
      <MarineServices locale={locale} />
      <WhyUs locale={locale} />
      <Operations locale={locale} />
      <CtaBand locale={locale} />
    </>
  )
}

/* ---------------------------------------------------------------- 01 HERO */
function Hero({ locale }: { locale: Locale }) {
  return (
    <div className="surface-hero relative overflow-hidden text-white">
      <Container wide className="relative">
        <div className="grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28">
          <div>
            <Eyebrow className="!text-signal">{home.hero.eyebrow[locale]}</Eyebrow>

            <h1 className="mt-7 max-w-[16ch] text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
              {home.hero.title[locale]}
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy-100/80">{home.hero.lead[locale]}</p>

            {/* Rapor 9/01: iki ana CTA */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href={href('requestCharter', locale)}
                className="group inline-flex items-center justify-between gap-8 bg-white px-7 py-4.5 text-sm font-medium text-navy-950 transition-colors hover:bg-navy-100"
              >
                {ui.requestCharter[locale]}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href={href('marineAssistance', locale)}
                className="group inline-flex items-center justify-between gap-8 border border-white/25 px-7 py-4.5 text-sm font-medium transition-colors hover:border-white/60 hover:bg-white/5"
              >
                {ui.marineAssistance[locale]}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/45">
              <span className="eyebrow text-signal">{ui.emergencyLine[locale]}</span>
              <a
                href={`tel:${site.contact.phone247.replace(/\s/g, '')}`}
                className="font-mono text-white transition-opacity hover:opacity-70"
              >
                {site.contact.phone247}
              </a>
            </p>
          </div>

          <Photo
            image="bulk-carrier-berth"
            locale={locale}
            ratio="aspect-[4/5]"
            priority
            sizes="(min-width: 1024px) 40vw, 0px"
            className="hidden lg:block"
          />
        </div>
      </Container>

      {/* Rapor uyarisi: olmayan rakam kullanilmaz. site.facts bos ise bu serit gorunmez. */}
      {site.facts.length > 0 && (
        <div className="border-t border-white/10">
          <Container wide className="!px-0">
            <StatRow items={site.facts.map((f) => ({ value: f.value, label: f[locale] }))} />
          </Container>
        </div>
      )}
    </div>
  )
}

/* --------------------------------------------------------- 02 WHAT WE DO */
function WhatWeDo({ locale }: { locale: Locale }) {
  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow={home.whatWeDo.eyebrow[locale]}
          no="02"
          title={home.whatWeDo.title[locale]}
          lead={home.whatWeDo.lead[locale]}
        />

        <div className="mt-14 grid gap-px border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <Link
              key={svc.key}
              href={href(svc.key, locale)}
              className="group flex flex-col bg-offwhite p-8 transition-colors duration-300 hover:bg-white lg:p-10"
            >
              <span className="eyebrow text-navy-700/50">{svc.no}</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy-950">{svc.title[locale]}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed font-medium text-navy-700">
                {svc.promise[locale]}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-950/60">{svc.summary[locale]}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-navy-700">
                {ui.learnMore[locale]}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}

          <div className="flex flex-col justify-between bg-navy-950 p-8 text-white lg:p-10">
            <div>
              <span className="eyebrow text-navy-300">{ui.emergencyLine[locale]}</span>
              <p className="mt-5 text-lg leading-snug font-medium">{ui.emergencyNote[locale]}</p>
            </div>
            <a
              href={`tel:${site.contact.phone247.replace(/\s/g, '')}`}
              className="mt-8 font-mono text-xl text-signal transition-opacity hover:opacity-75"
            >
              {site.contact.phone247}
            </a>
          </div>
        </div>
      </Container>
    </Section>
  )
}

/* ---------------------------------------------------------- 03 COVERAGE */
function Coverage({ locale }: { locale: Locale }) {
  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow={home.coverage.eyebrow[locale]}
            no="03"
            tone="dark"
            title={home.coverage.title[locale]}
            lead={home.coverage.lead[locale]}
          />

          <div className="divide-y divide-white/10 border-t border-white/10">
            {operatingAreas.map((area) => (
              <div key={area.key} className="py-6">
                <h3 className="text-lg font-semibold text-white">{area.title[locale]}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-100/65">{area.body[locale]}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-navy-300/70 uppercase">
                  {area.ports.map((port) => (
                    <li key={port}>{port}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Link
            href={href('operatingAreas', locale)}
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-white"
          >
            {locale === 'tr' ? 'Tüm operasyon bölgeleri' : 'All operating areas'}
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </Section>
  )
}

/* ----------------------------------------------------------- 04 CARGOES */
function Cargoes({ locale }: { locale: Locale }) {
  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow={home.cargoes.eyebrow[locale]}
          no="04"
          title={home.cargoes.title[locale]}
          lead={home.cargoes.lead[locale]}
        />

        <div className="mt-14 grid gap-px border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {cargoes.map((cargo, i) => (
            <div key={cargo.key} className="bg-offwhite p-7">
              <span className="eyebrow text-navy-700/45 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy-950">{cargo.title[locale]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-950/60">{cargo.note[locale]}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link href={href('cargoes', locale)} className="group inline-flex items-center gap-2.5 text-sm font-medium text-navy-700">
            {locale === 'tr' ? 'Yük detaylarına git' : 'See cargo details'}
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </Section>
  )
}

/* -------------------------------------------------------- 05 CHARTERING */
function CharteringProcess({ locale }: { locale: Locale }) {
  return (
    <Section tone="muted">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow={home.chartering.eyebrow[locale]}
              no="05"
              title={home.chartering.title[locale]}
              lead={home.chartering.lead[locale]}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={href('chartering', locale)}
                className="group inline-flex items-center gap-2.5 bg-navy-700 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-navy-600"
              >
                {locale === 'tr' ? 'Gemi Kiralama' : 'Ship Chartering'}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href={href('shipbroking', locale)}
                className="group inline-flex items-center gap-2.5 border border-navy-950/20 px-6 py-3.5 text-sm font-medium text-navy-950 transition-colors hover:border-navy-950/50"
              >
                {locale === 'tr' ? 'Gemi Brokerliği' : 'Ship Brokerage'}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <ol className="divide-y divide-navy-950/10 border-t border-navy-950/10">
            {home.chartering.steps.map((step) => (
              <li key={step.no} className="grid gap-2 py-8 sm:grid-cols-[4rem_1fr] sm:gap-6">
                <span className="eyebrow pt-1.5 text-navy-700/50 tabular-nums">{step.no}</span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-950">{step.title[locale]}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-950/65">{step.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}

/* --------------------------------------------------- 06 MARINE SERVICES */
function MarineServices({ locale }: { locale: Locale }) {
  return (
    <Section tone="navy">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading
            eyebrow={home.marineServices.eyebrow[locale]}
            no="06"
            tone="dark"
            title={home.marineServices.title[locale]}
            lead={home.marineServices.lead[locale]}
          />

          <div className="flex items-end">
            <div className="flex w-full flex-col gap-3 sm:flex-row">
              <Link
                href={href('marineServices', locale)}
                className="group inline-flex flex-1 items-center justify-between gap-6 bg-white/10 px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-white/20"
              >
                {locale === 'tr' ? 'Deniz Hizmetleri' : 'Marine Services'}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href={href('marineAssistance', locale)}
                className="group inline-flex flex-1 items-center justify-between gap-6 bg-signal px-6 py-4 text-sm font-semibold text-navy-950 transition-colors hover:bg-signal-dark hover:text-white"
              >
                {ui.marineAssistanceShort[locale]}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {towageOperations.map((op) => (
            <div key={op.code} className="bg-navy-900 p-8">
              <span className="eyebrow text-navy-300/70">{op.code}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{op.title[locale]}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-100/65">{op.body[locale]}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

/* ------------------------------------------------------------ 07 WHY US */
function WhyUs({ locale }: { locale: Locale }) {
  return (
    <Section tone="light">
      <Container>
        <SectionHeading eyebrow={home.whyUs.eyebrow[locale]} no="07" title={home.whyUs.title[locale]} />

        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {home.whyUs.items.map((item) => (
            <div key={item.title.en} className="border-t border-navy-950/15 pt-6">
              <h3 className="text-base font-semibold text-navy-950">{item.title[locale]}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-950/60">{item.body[locale]}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

/* -------------------------------------------------------- 08 OPERATIONS */
function Operations({ locale }: { locale: Locale }) {
  const frames = [
    {
      image: 'grain-hold-loading' as const,
      caption: {
        tr: 'Hububat yüklemesi — ambar ağzından yükleme kolu takibi',
        en: 'Grain loading — following the loading arm from the hatch',
      },
    },
    {
      image: 'container-lift' as const,
      caption: {
        tr: 'Rıhtımda elleçleme — vinç ve yer ekibi koordinasyonu',
        en: 'Handling on the quay — crane and shore gang coordination',
      },
    },
    {
      image: 'project-blades-wide' as const,
      caption: {
        tr: 'Proje yükü seferi — güvertede istiflenmiş türbin kanatları',
        en: 'Project cargo voyage — turbine blades stowed on deck',
      },
    },
  ]

  return (
    <Section tone="muted">
      <Container>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={home.operations.eyebrow[locale]}
            no="08"
            title={home.operations.title[locale]}
            lead={home.operations.lead[locale]}
          />
          <Link
            href={href('operations', locale)}
            className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-medium text-navy-700"
          >
            {locale === 'tr' ? 'Operasyon kayıtları' : 'Operational record'}
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {frames.map((frame) => (
            <Photo
              key={frame.image}
              image={frame.image}
              locale={locale}
              ratio="aspect-[3/4] sm:aspect-[4/5]"
              sizes="(min-width: 640px) 31vw, 100vw"
            >
              <PhotoCaption>{frame.caption[locale]}</PhotoCaption>
            </Photo>
          ))}
        </div>
      </Container>
    </Section>
  )
}
