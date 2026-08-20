import Link from 'next/link'
import { Container, Section, SectionHeading, Eyebrow, Photo, PhotoCaption, Arrow, StatRow } from './ui'
import { CtaBand } from './CtaBand'
import { href } from '@/lib/routes'
import { site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'
import { home } from '@/content/pages/home'
import { services, coverage } from '@/content/taxonomy'

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <WhatWeDo locale={locale} />
      <Process locale={locale} />
      <WhyUs locale={locale} />
      <Field locale={locale} />
      <CtaBand locale={locale} />
    </>
  )
}

/* ---------------------------------------------------------------- 01 HERO */
function Hero({ locale }: { locale: Locale }) {
  return (
    <div className="surface-hero relative overflow-hidden text-white">
      <Container wide className="relative">
        <div className="grid items-center gap-14 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-28">
          <div>
            <Eyebrow className="!text-signal">{home.hero.eyebrow[locale]}</Eyebrow>

            <h1 className="mt-7 max-w-[17ch] text-[2.4rem] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]">
              {home.hero.title[locale]}
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy-100/80">{home.hero.lead[locale]}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href={href('serviceRequest', locale)}
                className="group inline-flex items-center justify-between gap-8 bg-white px-7 py-4.5 text-sm font-medium text-navy-950 transition-colors hover:bg-navy-100"
              >
                {ui.requestQuote[locale]}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href={href('delivery', locale)}
                className="group inline-flex items-center justify-between gap-8 border border-white/25 px-7 py-4.5 text-sm font-medium transition-colors hover:border-white/60 hover:bg-white/5"
              >
                {locale === 'tr' ? 'Yat Transferi' : 'Yacht Delivery'}
                <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <p className="mt-8 text-sm text-white/45">{coverage[locale]}</p>
          </div>

          <Photo
            image="yacht-berth-tr"
            locale={locale}
            ratio="aspect-[4/5]"
            priority
            sizes="(min-width: 1024px) 42vw, 0px"
            className="hidden lg:block"
          />
        </div>
      </Container>

      {/* Olmayan rakam kullanilmaz: site.facts bos ise bu serit gorunmez. */}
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

        <div className="mt-14 grid gap-px border border-navy-950/10 bg-navy-950/10 md:grid-cols-3">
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
        </div>
      </Container>
    </Section>
  )
}

/* ----------------------------------------------------------- 03 PROCESS */
function Process({ locale }: { locale: Locale }) {
  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow={home.process.eyebrow[locale]}
              no="03"
              tone="dark"
              title={home.process.title[locale]}
              lead={home.process.lead[locale]}
            />
            <Link
              href={href('delivery', locale)}
              className="group mt-8 inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-sm font-medium text-navy-950 transition-colors hover:bg-navy-100"
            >
              {locale === 'tr' ? 'Transfer hizmeti' : 'Delivery service'}
              <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <ol className="divide-y divide-white/10 border-t border-white/10">
            {home.process.steps.map((step) => (
              <li key={step.no} className="grid gap-2 py-8 sm:grid-cols-[4rem_1fr] sm:gap-6">
                <span className="eyebrow pt-1.5 text-navy-300/60 tabular-nums">{step.no}</span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{step.title[locale]}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-100/70">{step.body[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}

/* ------------------------------------------------------------ 04 WHY US */
function WhyUs({ locale }: { locale: Locale }) {
  return (
    <Section tone="light">
      <Container>
        <SectionHeading eyebrow={home.whyUs.eyebrow[locale]} no="04" title={home.whyUs.title[locale]} />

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

/* -------------------------------------------------------------- 05 FIELD */
function Field({ locale }: { locale: Locale }) {
  const frames = [
    {
      image: 'yacht-underway' as const,
      caption: {
        tr: 'Transfer seferi — seyir halinde, günlük pozisyon raporu',
        en: 'Delivery passage — under way, daily position report',
      },
    },
    {
      image: 'engine-room' as const,
      caption: {
        tr: 'Bakım işi — makine dairesinde fotoğraflı kayıt',
        en: 'Maintenance job — photographed record in the engine room',
      },
    },
    {
      image: 'gulet-marina' as const,
      caption: {
        tr: 'Marina çalışması — bağlama, teslim ve sezon hazırlığı',
        en: 'Marina work — mooring, handover and season preparation',
      },
    },
  ]

  return (
    <Section tone="muted">
      <Container>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={home.field.eyebrow[locale]}
            no="05"
            title={home.field.title[locale]}
            lead={home.field.lead[locale]}
          />
          <Link
            href={href('operations', locale)}
            className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-medium text-navy-700"
          >
            {locale === 'tr' ? 'Sefer kayıtları' : 'Passage records'}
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
