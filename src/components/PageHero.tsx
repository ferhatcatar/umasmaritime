import Link from 'next/link'
import Image from 'next/image'
import { Container } from './ui'
import { images, type ImageKey } from '@/content/images'
import { href, routes, type PageKey } from '@/lib/routes'
import { ui } from '@/content/ui'
import type { Locale } from '@/content/site'

/** Ic sayfalarin ust bolumu: breadcrumb + baslik + vaat cumlesi */
export function PageHero({
  locale,
  pageKey,
  eyebrow,
  title,
  lead,
  meta,
  image,
}: {
  locale: Locale
  pageKey: PageKey
  eyebrow?: string
  title: string
  lead: string
  /** Sag tarafta gosterilecek teknik kunye satirlari */
  meta?: { term: string; value: string }[]
  /** Arka plan gorseli - koyu lacivert perde altinda kullanilir */
  image?: ImageKey
}) {
  const bg = image ? images[image] : null

  return (
    <div className="surface-hero relative overflow-hidden text-white">
      {bg && (
        <>
          <Image
            src={bg.src}
            alt=""
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={bg.blurDataURL}
            className="object-cover object-center saturate-[0.8]"
          />
          {/* Perde: gorsel secilsin ama metin AA kontrastin uzerinde kalsin.
              Mobilde metin tam genislikte oldugu icin dikey, genis ekranda yatay. */}
          <span aria-hidden className="absolute inset-0 bg-navy-950/45" />
          <span
            aria-hidden
            className="absolute inset-0 bg-linear-to-b from-navy-950/95 via-navy-950/75 to-navy-950/60 lg:bg-linear-to-r lg:from-navy-950 lg:via-navy-950/80 lg:to-navy-950/25"
          />
        </>
      )}
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="eyebrow flex items-center gap-2.5 text-navy-300">
          <Link href={href('home', locale)} className="transition-colors hover:text-white">
            {ui.breadcrumbHome[locale]}
          </Link>
          <span className="opacity-40">/</span>
          <span className="text-white/70">{routes[pageKey].nav[locale]}</span>
        </nav>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            {eyebrow && <p className="eyebrow text-signal">{eyebrow}</p>}
            <h1 className="mt-4 max-w-3xl text-4xl leading-[1.06] font-semibold tracking-[-0.025em] sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-100/80">{lead}</p>
          </div>

          {meta && meta.length > 0 && (
            <dl className="self-end border-t border-white/15 pt-6 text-sm lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              {meta.map((m) => (
                <div key={m.term} className="flex justify-between gap-6 border-b border-white/10 py-3 last:border-b-0">
                  <dt className="eyebrow pt-0.5 text-navy-300">{m.term}</dt>
                  <dd className="text-right text-white/85">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Container>
    </div>
  )
}
