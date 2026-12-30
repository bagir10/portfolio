import { useMemo } from 'react'
import { formatDate, formatDecimal, ui, type UiKey } from '@/data/i18n'
import type { Localized } from '@/data/types'
import { useLangFromUrl } from './navigation'

/** Dashes and slashes stay on the line of the word before them. */
const tidy = (text: string) => text.replaceAll(' — ', '\u00a0— ').replaceAll(' / ', '\u00a0/ ')

/** Current language and the helpers that depend on it. */
export function useI18n() {
  const lang = useLangFromUrl()
  return useMemo(
    () => ({
      lang,
      /** Fixed interface text by key. */
      t: (key: UiKey) => tidy(ui[key][lang]),
      /** Text from a data file. */
      pick: (text: Localized) => tidy(text[lang]),
      date: (iso: string) => formatDate(iso, lang),
      decimal: (value: number, digits?: number) => formatDecimal(value, lang, digits),
    }),
    [lang],
  )
}
