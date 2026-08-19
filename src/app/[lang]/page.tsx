import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomePage } from '@/components/HomePage'
import { JsonLd, breadcrumbSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { locales, type Locale } from '@/content/site'

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!locales.includes(lang as Locale)) return {}
  return buildMetadata('home', lang as Locale)
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!locales.includes(lang as Locale)) notFound()
  const locale = lang as Locale

  return (
    <>
      <JsonLd data={breadcrumbSchema('home', locale)} />
      <HomePage locale={locale} />
    </>
  )
}
