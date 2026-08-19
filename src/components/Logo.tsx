import Image from 'next/image'
import Link from 'next/link'
import { href } from '@/lib/routes'
import { site, type Locale } from '@/content/site'

/**
 * Marka kilidi: sembol + kelime markasi yan yana.
 * Koyu zeminlerde acik varyant kullanilir (public/brand/*-light.png).
 */
export function Logo({
  locale,
  inverted = false,
  size = 'default',
  className = '',
}: {
  locale: Locale
  inverted?: boolean
  size?: 'default' | 'compact'
  className?: string
}) {
  const markH = size === 'compact' ? 30 : 36
  const wordH = size === 'compact' ? 24 : 28
  const suffix = inverted ? '-light' : ''

  return (
    <Link
      href={href('home', locale)}
      aria-label={`${site.brand} ${site.brandSuffix}`}
      className={`flex shrink-0 items-center gap-2.5 transition-opacity duration-300 hover:opacity-80 ${className}`}
    >
      <Image
        src={`/brand/mark${suffix}.png`}
        alt=""
        width={Math.round((518 / 512) * markH)}
        height={markH}
        priority
        className="h-auto w-auto"
        style={{ height: markH, width: 'auto' }}
      />
      <Image
        src={`/brand/wordmark${suffix}.png`}
        alt={`${site.brand} ${site.brandSuffix}`}
        width={Math.round((685 / 180) * wordH)}
        height={wordH}
        priority
        style={{ height: wordH, width: 'auto' }}
      />
    </Link>
  )
}
