import { useEffect } from 'react'
import { profile } from '@/data/profile'
import type { Lang, ViewPath } from '@/data/types'
import { titleOf } from './catalog'

/** Keeps the document language, title and description in step with the page. */
export function useDocumentHead(lang: Lang, view: ViewPath | null) {
  useEffect(() => {
    const title = view && titleOf(view)
    document.documentElement.lang = lang
    document.title = title ? `${title[lang]} | ${profile.name[lang]}` : profile.seo.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', profile.seo.description[lang])
  }, [lang, view])

  // Search engines want full addresses here. When the build did not know the address of
  // the site, the browser does.
  useEffect(() => {
    document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((link) => {
      link.setAttribute('href', link.href)
    })
  }, [])
}
