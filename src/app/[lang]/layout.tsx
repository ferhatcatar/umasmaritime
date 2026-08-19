import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { locales, localeMeta, site, type Locale } from '@/content/site'
import { ui } from '@/content/ui'
import { organizationSchema, websiteSchema } from '@/lib/schema'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-mono-tech',
})

export const viewport: Viewport = {
  themeColor: '#07131F',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Favicon ve uygulama ikonu dosya tabanli cozulur:
  // src/app/icon.png + src/app/apple-icon.png
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!locales.includes(lang as Locale)) notFound()
  const locale = lang as Locale

  return (
    <html lang={localeMeta[locale].htmlLang} className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:bg-navy-950 focus:px-4 focus:py-2 focus:text-white"
        >
          {ui.skipToContent[locale]}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema(locale), websiteSchema(locale)]),
          }}
        />
      </body>
    </html>
  )
}
