import Link from 'next/link'
import { Container } from '@/components/ui'
import { Arrow } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="surface-hero text-white">
      <Container className="flex min-h-[60vh] flex-col justify-center py-24">
        <p className="eyebrow text-signal">404</p>
        <h1 className="mt-5 max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          Sayfa bulunamadı · Page not found
        </h1>
        <p className="mt-5 max-w-xl text-navy-100/70">
          Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.
          <br />
          The page you are looking for may have moved, or may never have existed.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/tr" className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-sm font-medium text-navy-950">
            Ana Sayfa
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link href="/en" className="group inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 text-sm font-medium">
            Home
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </div>
  )
}
