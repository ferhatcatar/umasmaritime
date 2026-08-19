import Link from 'next/link'
import { Container, Section, SectionHeading, Photo, PhotoCaption, Arrow, DataList } from './ui'
import type { Block } from '@/content/blocks'
import { href, routes } from '@/lib/routes'
import { ui } from '@/content/ui'
import { blurbFor } from '@/content/taxonomy'
import type { Locale } from '@/content/site'

export function Blocks({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} locale={locale} index={i} />
      ))}
    </>
  )
}

function BlockRenderer({ block, locale, index }: { block: Block; locale: Locale; index: number }) {
  const no = String(index + 1).padStart(2, '0')

  switch (block.type) {
    case 'prose': {
      const flip = block.photoSide === 'left'
      return (
        <Section tone={block.tone ?? 'light'}>
          <Container>
            <div className={`grid gap-12 ${block.photo ? 'lg:grid-cols-[1.1fr_0.9fr] lg:gap-16' : ''}`}>
              <div className={flip ? 'lg:order-2' : ''}>
                <SectionHeading
                  eyebrow={block.eyebrow?.[locale]}
                  no={block.eyebrow ? no : undefined}
                  title={block.title[locale]}
                />
                <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-navy-950/70">
                  {block.body[locale].map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              {block.photo && (
                <Photo
                  image={block.photo}
                  locale={locale}
                  ratio="aspect-[4/5]"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className={`self-start ${flip ? 'lg:order-1' : ''}`}
                />
              )}
            </div>
          </Container>
        </Section>
      )
    }

    case 'grid': {
      const tone = block.tone ?? 'light'
      const dark = tone === 'navy' || tone === 'dark'
      const cols = block.columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
      return (
        <Section tone={tone}>
          <Container>
            <SectionHeading
              eyebrow={block.eyebrow?.[locale]}
              no={block.eyebrow ? no : undefined}
              title={block.title[locale]}
              lead={block.lead?.[locale]}
              tone={dark ? 'dark' : 'light'}
            />
            <div
              className={`mt-14 grid gap-px ${cols} ${
                dark ? 'bg-white/10' : 'border border-navy-950/10 bg-navy-950/10'
              }`}
            >
              {block.items.map((item, i) => (
                <div
                  key={i}
                  className={`p-8 ${tone === 'navy' ? 'bg-navy-900' : tone === 'dark' ? 'bg-navy-950' : tone === 'muted' ? 'bg-offwhite' : 'bg-offwhite'}`}
                >
                  <span className={`eyebrow tabular-nums ${dark ? 'text-navy-300/70' : 'text-navy-700/50'}`}>
                    {item.code ?? String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className={`mt-4 text-lg font-semibold ${dark ? 'text-white' : 'text-navy-950'}`}>
                    {item.title[locale]}
                  </h3>
                  <p className={`mt-2.5 text-sm leading-relaxed ${dark ? 'text-navy-100/65' : 'text-navy-950/60'}`}>
                    {item.body[locale]}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )
    }

    case 'steps': {
      const tone = block.tone ?? 'muted'
      const dark = tone === 'navy'
      return (
        <Section tone={tone}>
          <Container>
            <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <SectionHeading
                  eyebrow={block.eyebrow?.[locale]}
                  no={block.eyebrow ? no : undefined}
                  title={block.title[locale]}
                  lead={block.lead?.[locale]}
                  tone={dark ? 'dark' : 'light'}
                />
              </div>
              <ol className={`border-t ${dark ? 'divide-y divide-white/10 border-white/10' : 'divide-y divide-navy-950/10 border-navy-950/10'}`}>
                {block.items.map((step, i) => (
                  <li key={i} className="grid gap-2 py-8 sm:grid-cols-[4rem_1fr] sm:gap-6">
                    <span className={`eyebrow pt-1.5 tabular-nums ${dark ? 'text-navy-300/60' : 'text-navy-700/50'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className={`text-lg font-semibold ${dark ? 'text-white' : 'text-navy-950'}`}>
                        {step.title[locale]}
                      </h3>
                      <p className={`mt-2 text-[0.9375rem] leading-relaxed ${dark ? 'text-navy-100/70' : 'text-navy-950/65'}`}>
                        {step.body[locale]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </Section>
      )
    }

    case 'datalist': {
      const tone = block.tone ?? 'light'
      const dark = tone === 'navy'
      return (
        <Section tone={tone}>
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <SectionHeading
                eyebrow={block.eyebrow?.[locale]}
                no={block.eyebrow ? no : undefined}
                title={block.title[locale]}
                lead={block.lead?.[locale]}
                tone={dark ? 'dark' : 'light'}
              />
              <div className={`border-t ${dark ? 'border-white/10 text-white' : 'border-navy-950/10'}`}>
                <DataList
                  tone={dark ? 'dark' : 'light'}
                  items={block.items.map((item) => ({
                    term: item.term[locale],
                    value: item.value[locale],
                  }))}
                />
              </div>
            </div>
          </Container>
        </Section>
      )
    }

    case 'callout': {
      const warning = block.variant === 'warning'
      return (
        <Section tone="light" className="!py-10">
          <Container>
            <div
              className={`border-l-2 py-6 pl-6 sm:pl-8 ${
                warning ? 'border-signal bg-signal/5' : 'border-navy-700 bg-navy-100/30'
              } sm:py-8 sm:pr-8`}
            >
              <h3 className="text-base font-semibold text-navy-950">{block.title[locale]}</h3>
              <p className="mt-2 max-w-3xl text-[0.9375rem] leading-relaxed text-navy-950/70">
                {block.body[locale]}
              </p>
            </div>
          </Container>
        </Section>
      )
    }

    case 'faq': {
      return (
        <Section tone={block.tone ?? 'muted'}>
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <SectionHeading
                eyebrow={block.eyebrow?.[locale]}
                no={block.eyebrow ? no : undefined}
                title={block.title[locale]}
              />
              <div className="border-t border-navy-950/10">
                {block.items.map((item, i) => (
                  <details key={i} className="group border-b border-navy-950/10 py-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium text-navy-950 marker:hidden">
                      {item.q[locale]}
                      <span className="mt-1.5 shrink-0 text-navy-700 transition-transform duration-300 group-open:rotate-45">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                          <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-navy-950/65">
                      {item.a[locale]}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )
    }

    case 'photoband': {
      return (
        <section className="relative bg-navy-950">
          <Photo
            image={block.image}
            locale={locale}
            treatment="deep"
            ratio={block.height === 'tall' ? 'aspect-[3/2] sm:aspect-[21/9]' : 'aspect-[4/3] sm:aspect-[3/1]'}
            sizes="100vw"
          >
            {block.caption && (
              <PhotoCaption>{block.caption[locale]}</PhotoCaption>
            )}
          </Photo>
        </section>
      )
    }

    case 'photogrid': {
      return (
        <Section tone={block.tone ?? 'light'}>
          <Container>
            {block.title && (
              <SectionHeading
                eyebrow={block.eyebrow?.[locale]}
                no={block.eyebrow ? no : undefined}
                title={block.title[locale]}
              />
            )}
            <div
              className={`grid gap-4 sm:grid-cols-2 ${
                block.items.length >= 4 ? 'lg:grid-cols-4' : block.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
              } ${block.title ? 'mt-12' : ''}`}
            >
              {block.items.map((item) => (
                <Photo
                  key={item.image}
                  image={item.image}
                  locale={locale}
                  ratio="aspect-[4/5]"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw"
                >
                  <PhotoCaption>{item.caption[locale]}</PhotoCaption>
                </Photo>
              ))}
            </div>
          </Container>
        </Section>
      )
    }

    case 'related': {
      return (
        <Section tone="light" className="!pb-24">
          <Container>
            <p className="eyebrow text-navy-700">{block.title[locale]}</p>
            <div className="mt-8 grid gap-px border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2 lg:grid-cols-3">
              {block.keys.map((key) => {
                const blurb = blurbFor(key, locale)
                return (
                  <Link key={key} href={href(key, locale)} className="group bg-offwhite p-7 transition-colors hover:bg-white">
                    <span className="flex items-center justify-between gap-4">
                      <span className="text-base font-semibold text-navy-950">{routes[key].nav[locale]}</span>
                      <Arrow className="shrink-0 text-navy-700 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    {blurb && <span className="mt-2 block text-sm leading-relaxed text-navy-950/55">{blurb}</span>}
                  </Link>
                )
              })}
            </div>
          </Container>
        </Section>
      )
    }
  }
}
