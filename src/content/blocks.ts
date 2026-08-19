import type { Locale } from './site'
import type { PageKey } from '@/lib/routes'
import type { ImageKey } from './images'

export type L = Record<Locale, string>
export type LList = Record<Locale, string[]>

/** Sayfa govdesi blok tipleri - tum ic sayfalar bu modelden uretilir. */
export type Block =
  | {
      type: 'prose'
      eyebrow?: L
      title: L
      /** Her eleman bir paragraf */
      body: LList
      photo?: ImageKey
      /** Fotograf metnin solunda mi sagında mi */
      photoSide?: 'left' | 'right'
      tone?: 'light' | 'muted'
    }
  | {
      type: 'grid'
      eyebrow?: L
      title: L
      lead?: L
      items: { code?: string; title: L; body: L }[]
      columns?: 2 | 3
      tone?: 'light' | 'muted' | 'navy' | 'dark'
    }
  | {
      type: 'steps'
      eyebrow?: L
      title: L
      lead?: L
      items: { title: L; body: L }[]
      tone?: 'light' | 'muted' | 'navy'
    }
  | {
      type: 'datalist'
      eyebrow?: L
      title: L
      lead?: L
      items: { term: L; value: L }[]
      tone?: 'light' | 'muted' | 'navy'
    }
  | {
      type: 'callout'
      title: L
      body: L
      variant?: 'note' | 'warning'
    }
  | {
      type: 'faq'
      eyebrow?: L
      title: L
      items: { q: L; a: L }[]
      tone?: 'light' | 'muted'
    }
  | {
      type: 'related'
      title: L
      keys: PageKey[]
    }
  | {
      /** Tam genislikte gorsel bandi - uzun sayfalari boler */
      type: 'photoband'
      image: ImageKey
      caption?: L
      height?: 'short' | 'tall'
    }
  | {
      type: 'photogrid'
      eyebrow?: L
      title?: L
      items: { image: ImageKey; caption: L }[]
      tone?: 'light' | 'muted'
    }

export type PageContent = {
  hero: {
    eyebrow?: L
    title: L
    lead: L
    meta?: { term: L; value: L }[]
    /** Sayfa basligi arka plan gorseli */
    image?: ImageKey
  }
  blocks: Block[]
  cta?: 'charter' | 'assistance'
}
