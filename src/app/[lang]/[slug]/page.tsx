import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { Blocks } from '@/components/Blocks'
import { CtaBand } from '@/components/CtaBand'
import { ContactPage } from '@/components/ContactPage'
import { CharterRequestPage, MarineAssistanceRequestPage } from '@/components/RequestPages'
import { CreditsPage } from '@/components/CreditsPage'
import { contentPages } from '@/content/pages'
import { locales, type Locale } from '@/content/site'
import { keyFromSlug, pageKeys, routes, type PageKey } from '@/lib/routes'
import { buildMetadata } from '@/lib/seo'
import { JsonLd, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema'
import { services } from '@/content/taxonomy'

/** Tum TR/EN slug kombinasyonlari build sirasinda statik uretilir. */
export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = []
  for (const lang of locales) {
    for (const key of pageKeys) {
      const slug = routes[key].slug[lang]
      if (slug) params.push({ lang, slug })
    }
  }
  return params
}

export const dynamicParams = false

async function resolve(params: Promise<{ lang: string; slug: string }>) {
  const { lang, slug } = await params
  if (!locales.includes(lang as Locale)) return null
  const locale = lang as Locale
  const key = keyFromSlug(slug, locale)
  if (!key) return null
  return { locale, key }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const resolved = await resolve(params)
  if (!resolved) return {}
  return buildMetadata(resolved.key, resolved.locale)
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const resolved = await resolve(params)
  if (!resolved) notFound()
  const { locale, key } = resolved

  if (key === 'contact') return <><JsonLd data={breadcrumbSchema(key, locale)} /><ContactPage locale={locale} /></>
  if (key === 'requestCharter') return <><JsonLd data={breadcrumbSchema(key, locale)} /><CharterRequestPage locale={locale} /></>
  if (key === 'marineAssistance') return <><JsonLd data={breadcrumbSchema(key, locale)} /><MarineAssistanceRequestPage locale={locale} /></>
  if (key === 'credits') return <><JsonLd data={breadcrumbSchema(key, locale)} /><CreditsPage locale={locale} /></>

  const content = contentPages[key]
  if (!content) notFound()

  const isService = services.some((s) => s.key === key) || key === 'towage' || key === 'escortTowage'
  const faqBlock = content.blocks.find((b) => b.type === 'faq')

  const schemas: object[] = [breadcrumbSchema(key, locale)]
  if (isService) schemas.push(serviceSchema(key as PageKey, locale))
  if (faqBlock && faqBlock.type === 'faq') {
    schemas.push(faqSchema(faqBlock.items.map((i) => ({ q: i.q[locale], a: i.a[locale] }))))
  }

  return (
    <>
      <JsonLd data={schemas} />
      <PageHero
        locale={locale}
        pageKey={key}
        eyebrow={content.hero.eyebrow?.[locale]}
        title={content.hero.title[locale]}
        lead={content.hero.lead[locale]}
        meta={content.hero.meta?.map((m) => ({ term: m.term[locale], value: m.value[locale] }))}
        image={content.hero.image}
      />
      <Blocks blocks={content.blocks} locale={locale} />
      {content.cta && <CtaBand locale={locale} variant={content.cta} />}
    </>
  )
}
