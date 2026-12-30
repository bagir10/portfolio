/** Shared shapes for everything in src/data. */

export type Lang = 'en' | 'az'

/** Text that exists in both site languages. */
export interface Localized {
  en: string
  az: string
}

export type SectionId =
  'overview' | 'experience' | 'projects' | 'certifications' | 'courses' | 'skills' | 'honors' | 'github' | 'contact'

/** Collections that open in a detail window (?view=<collection>/<slug>). */
export type Collection = 'projects' | 'certifications' | 'courses' | 'skills' | 'honors'

export type ViewPath = `${Collection}/${string}`

/**
 * Pictures. Only `image` is needed: put the file in /public/images and point to it.
 * The other two are refinements for speed and may be left out.
 */
export interface Pictured {
  image?: string
  /** Smaller copy for the cards, about 800px wide. */
  thumb?: string
  /** Width divided by height, so the page does not move while the picture loads. */
  ratio?: number
}

export interface ExternalLink {
  label: Localized
  href: string
  /** Optional text shown instead of the address itself. */
  text?: string
  /** Optional short remark under the link. */
  note?: Localized
}
