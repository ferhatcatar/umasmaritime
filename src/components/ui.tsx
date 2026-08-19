import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { images, type ImageKey } from '@/content/images'
import type { Locale } from '@/content/site'

/* ==========================================================================
   TEMEL YERLESIM
   ========================================================================== */

export function Container({
  children,
  className = '',
  wide = false,
}: {
  children: ReactNode
  className?: string
  wide?: boolean
}) {
  return (
    <div className={`mx-auto w-full px-6 sm:px-8 lg:px-12 ${wide ? 'max-w-[110rem]' : 'max-w-[84rem]'} ${className}`}>
      {children}
    </div>
  )
}

export function Section({
  children,
  className = '',
  tone = 'light',
  id,
}: {
  children: ReactNode
  className?: string
  tone?: 'light' | 'dark' | 'navy' | 'muted'
  id?: string
}) {
  const tones = {
    light: 'bg-offwhite text-navy-950',
    muted: 'bg-navy-100/40 text-navy-950',
    navy: 'bg-navy-900 text-white',
    dark: 'surface-technical text-white',
  }
  return (
    <section id={id} className={`${tones[tone]} py-20 sm:py-24 lg:py-28 ${className}`}>
      {children}
    </section>
  )
}

/* ==========================================================================
   TIPOGRAFI
   ========================================================================== */

export function Eyebrow({
  children,
  no,
  className = '',
}: {
  children: ReactNode
  no?: string
  className?: string
}) {
  return (
    <p className={`eyebrow flex items-center gap-3 text-navy-700 ${className}`}>
      {no && <span className="opacity-50 tabular-nums">{no}</span>}
      <span className="h-px w-6 bg-current opacity-40" aria-hidden />
      <span>{children}</span>
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  no,
  title,
  lead,
  align = 'left',
  tone = 'light',
  className = '',
}: {
  eyebrow?: string
  no?: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <Eyebrow no={no} className={`${dark ? '!text-navy-300' : ''} ${align === 'center' ? 'justify-center' : ''}`}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={`mt-5 text-3xl leading-[1.12] font-semibold tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-navy-950'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-navy-100/80' : 'text-navy-950/70'}`}>{lead}</p>
      )}
    </div>
  )
}

/* ==========================================================================
   BUTONLAR
   ========================================================================== */

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'signal' | 'light'

const buttonBase =
  'group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-3'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-navy-700 text-white hover:bg-navy-600',
  light: 'bg-white text-navy-950 hover:bg-navy-100',
  outline: 'border border-current/25 text-current hover:border-current/60 hover:bg-current/5',
  ghost: 'text-current hover:opacity-70 px-0',
  signal: 'bg-signal text-navy-950 hover:bg-signal-dark hover:text-white font-semibold',
}

export function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  external = false,
  type,
}: {
  href?: string
  children: ReactNode
  variant?: ButtonVariant
  className?: string
  external?: boolean
  type?: 'button' | 'submit'
}) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`
  const inner = (
    <>
      {children}
      {variant !== 'ghost' && (
        <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
      )}
      {variant === 'ghost' && (
        <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )
  if (!href) {
    return (
      <button type={type ?? 'button'} className={cls}>
        {inner}
      </button>
    )
  }
  if (external) {
    return (
      <a href={href} className={cls} rel="noopener noreferrer">
        {inner}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      <path d="M1 8h13m0 0-4.5-4.5M14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

/* ==========================================================================
   GORSEL
   Rapor bolum 13: gercek operasyon fotograflari esas; su an gecici notr
   denizcilik gorselleri kullaniliyor (bkz. src/content/images.ts).
   Tum gorseller ayni lacivert tonlama ile birlestirilir; boylece farkli
   kaynaklardan gelen kareler tek bir gorsel sistem gibi okunur.
   ========================================================================== */

export function Photo({
  image,
  locale,
  brief,
  className = '',
  ratio = 'aspect-[4/3]',
  priority = false,
  treatment = 'standard',
  sizes = '(min-width: 1024px) 45vw, 100vw',
  children,
}: {
  /** src/content/images.ts icindeki anahtar. Verilmezse yer tutucu cizilir. */
  image?: ImageKey
  locale?: Locale
  /** Gorsel yokken: buraya hangi gercek operasyon fotografi gelecek? */
  brief?: string
  className?: string
  ratio?: string
  priority?: boolean
  /** standard: hafif lacivert tonlama · deep: koyu zeminlere gomulen · plain: mudahalesiz */
  treatment?: 'standard' | 'deep' | 'plain'
  sizes?: string
  children?: ReactNode
}) {
  if (!image) {
    return (
      <figure
        className={`surface-technical relative overflow-hidden ${ratio} ${className}`}
        data-photo-placeholder={brief}
      >
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <span className="eyebrow text-white/35">Photo</span>
          <span className="mt-1.5 max-w-[24ch] text-[0.8125rem] leading-snug text-white/45">{brief}</span>
        </div>
        {children}
      </figure>
    )
  }

  const img = images[image]
  const alt = locale ? img.alt[locale] : img.alt.en

  return (
    <figure className={`relative overflow-hidden bg-navy-950 ${ratio} ${className}`}>
      <Image
        src={img.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={img.blurDataURL}
        className={`object-cover ${treatment === 'plain' ? '' : 'saturate-[0.88] contrast-[1.04]'}`}
      />
      {treatment !== 'plain' && (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-0 ${
            treatment === 'deep'
              ? 'bg-navy-950/45 mix-blend-multiply'
              : 'bg-navy-900/18 mix-blend-multiply'
          }`}
        />
      )}
      {children}
    </figure>
  )
}

/** Gorsel uzerine oturan kisa saha notu. */
export function PhotoCaption({ children }: { children: ReactNode }) {
  return (
    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/85 to-transparent p-5 pt-16">
      <span className="text-[0.8125rem] leading-snug text-white/85">{children}</span>
    </figcaption>
  )
}

/* ==========================================================================
   KART VE LISTE OGELERI
   ========================================================================== */

export function StatRow({ items }: { items: { value: string; label: string }[] }) {
  if (items.length === 0) return null
  return (
    <dl className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="bg-navy-950 px-6 py-8">
          <dt className="eyebrow text-navy-300">{item.label}</dt>
          <dd className="mt-3 text-3xl font-semibold tracking-tight text-white tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function DataList({
  items,
  tone = 'light',
}: {
  items: { term: string; value: ReactNode }[]
  tone?: 'light' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <dl className="divide-y divide-current/10">
      {items.map((item, i) => (
        <div key={i} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <dt className={`eyebrow pt-1 ${dark ? 'text-navy-300' : 'text-navy-700'}`}>{item.term}</dt>
          <dd className={`text-[0.95rem] leading-relaxed ${dark ? 'text-navy-100/80' : 'text-navy-950/75'}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
