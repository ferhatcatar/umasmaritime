'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { href, keyFromSlug, menuGroup, routes, type PageKey } from '@/lib/routes'
import { site, localeMeta, type Locale } from '@/content/site'
import { ui } from '@/content/ui'
import { blurbFor } from '@/content/taxonomy'
import { Arrow } from './ui'
import { Logo } from './Logo'

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const currentKey = resolveKey(pathname, locale)
  const other: Locale = locale === 'tr' ? 'en' : 'tr'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const closeServices = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140)
  }

  const topLinks = menuGroup('top')
  const serviceLinks = menuGroup('services')
  const companyLinks = menuGroup('company')

  return (
    <>
      {/* 7/24 operasyon seridi - rapor: 24/7 erisilebilirligi gorunur kilma */}
      <div className="bg-navy-950 text-white/70">
        <div className="mx-auto flex max-w-[110rem] items-center justify-between gap-4 px-6 py-2 text-xs sm:px-8 lg:px-12">
          <p className="hidden truncate sm:block">{ui.emergencyNote[locale]}</p>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${site.contact.phone247.replace(/\s/g, '')}`}
              className="flex items-center gap-2 font-medium text-white transition-opacity hover:opacity-70"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              <span className="eyebrow !tracking-[0.18em] text-white/60">{ui.emergencyLine[locale]}</span>
              <span className="font-mono tabular-nums">{site.contact.phone247}</span>
            </a>
            <LanguageSwitch locale={locale} other={other} currentKey={currentKey} />
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-navy-950/10 bg-offwhite/90 backdrop-blur-xl'
            : 'border-transparent bg-offwhite'
        }`}
      >
        <div className="mx-auto flex max-w-[110rem] items-center justify-between gap-8 px-6 py-4 sm:px-8 lg:px-12">
          <Logo locale={locale} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label={ui.menu[locale]}>
            <div className="relative" onMouseEnter={openServices} onMouseLeave={closeServices}>
              <button
                type="button"
                className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-navy-950/80 transition-colors hover:text-navy-700"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
              >
                {ui.services[locale]}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}>
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 w-[42rem] pt-2">
                  <div className="grid grid-cols-2 gap-px border border-navy-950/10 bg-navy-950/10 shadow-2xl shadow-navy-950/10">
                    {serviceLinks.map((key) => {
                      const blurb = blurbFor(key, locale)
                      return (
                        <Link
                          key={key}
                          href={href(key, locale)}
                          className="group bg-offwhite p-5 transition-colors hover:bg-white"
                        >
                          <span className="flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-navy-950">{routes[key].nav[locale]}</span>
                            <Arrow className="text-navy-700 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                          </span>
                          {blurb && (
                            <span className="mt-1.5 block text-xs leading-relaxed text-navy-950/55">
                              {blurb}
                            </span>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {topLinks.map((key) => (
              <NavLink key={key} pageKey={key} locale={locale} active={currentKey === key} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={href('requestCharter', locale)}
              className="hidden items-center gap-2 bg-navy-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-600 xl:inline-flex"
            >
              {ui.requestCharterShort[locale]}
              <Arrow />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex items-center gap-2 px-2 py-2 text-sm font-medium lg:hidden"
              aria-label={ui.menu[locale]}
              aria-expanded={mobileOpen}
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-6 bg-navy-950" />
                <span className="block h-px w-6 bg-navy-950" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-60 flex flex-col bg-navy-950 text-white lg:hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <Logo locale={locale} inverted size="compact" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={ui.close[locale]}
              className="p-2"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
                <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8">
            <p className="eyebrow text-navy-300">{ui.services[locale]}</p>
            <ul className="mt-4 space-y-px">
              {serviceLinks.map((key) => (
                <li key={key}>
                  <Link href={href(key, locale)} className="flex items-center justify-between border-b border-white/10 py-3.5 text-lg">
                    {routes[key].nav[locale]}
                    <Arrow className="text-navy-300" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="eyebrow mt-10 text-navy-300">{site.brand}</p>
            <ul className="mt-4 space-y-px">
              {[...topLinks, ...companyLinks].map((key) => (
                <li key={key}>
                  <Link href={href(key, locale)} className="flex items-center justify-between border-b border-white/10 py-3.5 text-lg">
                    {routes[key].nav[locale]}
                    <Arrow className="text-navy-300" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid gap-3">
              <Link href={href('requestCharter', locale)} className="flex items-center justify-between bg-white px-5 py-4 text-navy-950">
                <span className="font-medium">{ui.requestCharter[locale]}</span>
                <Arrow />
              </Link>
              <Link href={href('marineAssistance', locale)} className="flex items-center justify-between bg-signal px-5 py-4 font-semibold text-navy-950">
                <span>{ui.marineAssistance[locale]}</span>
                <Arrow />
              </Link>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">
              <p className="eyebrow text-navy-300">{ui.emergencyLine[locale]}</p>
              <a href={`tel:${site.contact.phone247.replace(/\s/g, '')}`} className="mt-2 block font-mono text-lg text-white">
                {site.contact.phone247}
              </a>
              <a href={`mailto:${site.contact.email}`} className="mt-3 block text-white/70">
                {site.contact.email}
              </a>
              <Link
                href={href(currentKey ?? 'home', other)}
                className="mt-6 inline-flex items-center gap-2 text-white"
              >
                {localeMeta[other].label}
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function NavLink({ pageKey, locale, active }: { pageKey: PageKey; locale: Locale; active: boolean }) {
  return (
    <Link
      href={href(pageKey, locale)}
      aria-current={active ? 'page' : undefined}
      className={`px-4 py-2.5 text-sm font-medium transition-colors ${
        active ? 'text-navy-700' : 'text-navy-950/80 hover:text-navy-700'
      }`}
    >
      {routes[pageKey].nav[locale]}
    </Link>
  )
}

function LanguageSwitch({
  locale,
  other,
  currentKey,
}: {
  locale: Locale
  other: Locale
  currentKey: PageKey | null
}) {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.18em] uppercase">
      <span className="text-white">{locale}</span>
      <span className="text-white/25">/</span>
      <Link
        href={href(currentKey ?? 'home', other)}
        hrefLang={other}
        className="text-white/50 transition-colors hover:text-white"
      >
        {other}
      </Link>
    </div>
  )
}

function resolveKey(pathname: string, locale: Locale): PageKey | null {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length <= 1) return 'home'
  return keyFromSlug(parts.slice(1).join('/'), locale)
}
