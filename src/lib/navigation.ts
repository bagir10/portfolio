import { useSyncExternalStore } from 'react'
import type { Lang, SectionId, ViewPath } from '@/data/types'
import { titleOf } from './catalog'

/**
 * The address bar is the single source of truth for two things:
 *   language  "/" is English, "/az/" is Azerbaijani
 *   detail    "?view=<collection>/<slug>" opens a detail window
 * so every state of the site can be linked, shared, and undone with the Back button.
 */

const CHANGED = 'site:navigate'
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

interface HistoryState {
  /** How many detail windows were opened one after another, to close them in one step. */
  depth?: number
}

const state = () => (window.history.state ?? {}) as HistoryState
const announce = () => window.dispatchEvent(new Event(CHANGED))

function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener)
  window.addEventListener(CHANGED, listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener(CHANGED, listener)
  }
}

// ---------------------------------------------------------------- language

const langPath = (lang: Lang) => (lang === 'az' ? `${base}/az/` : `${base}/`)

function readLang(): Lang {
  return window.location.pathname.startsWith(`${base}/az`) ? 'az' : 'en'
}

export const useLangFromUrl = () => useSyncExternalStore(subscribe, readLang)

export const langHref = (lang: Lang) => langPath(lang)

export function setLang(lang: Lang) {
  if (lang === readLang()) return
  const { search, hash } = window.location
  window.history.replaceState(window.history.state, '', `${langPath(lang)}${search}${hash}`)
  announce()
}

// ---------------------------------------------------------------- detail windows

function readView(): ViewPath | null {
  const raw = new URLSearchParams(window.location.search).get('view')
  if (!raw || !/^(projects|certifications|courses|skills|honors)\/[a-z0-9-]+$/.test(raw)) return null
  return titleOf(raw as ViewPath) ? (raw as ViewPath) : null
}

export const useView = () => useSyncExternalStore(subscribe, readView)

export const viewHref = (view: ViewPath) => `?view=${view}`

export function openView(view: ViewPath) {
  const current = readView()
  if (current === view) return
  const { pathname, hash } = window.location
  const depth = state().depth ?? 0
  // A window reached by a direct link has depth 0. Anything opened from it stays at 0,
  // because there is no plain page behind it in the history to go back to.
  const next: HistoryState = { depth: current ? (depth ? depth + 1 : 0) : 1 }
  window.history.pushState(next, '', `${pathname}${viewHref(view)}${hash}`)
  announce()
}

export function closeView() {
  if (!readView()) return
  const depth = state().depth ?? 0
  if (depth > 0) {
    window.history.go(-depth)
    return
  }
  const { pathname, hash } = window.location
  window.history.replaceState({}, '', `${pathname}${hash}`)
  announce()
}

/** Closes whatever is open on top of the page, then scrolls to a section. */
export function goToSection(id: SectionId) {
  const scroll = () =>
    // Two frames: the page has to be free to scroll again before it can move.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView()
        window.history.replaceState(window.history.state, '', `#${id}`)
      }),
    )
  // Going back in the history takes a moment, and the browser restores the scroll position then.
  if (readView() && (state().depth ?? 0) > 0) window.addEventListener('popstate', scroll, { once: true })
  else scroll()
  closeView()
}

/**
 * For links such as /#courses. The browser looks for the section before it exists, so the
 * page is lined up here instead, again each time something above still loads. Stops at the
 * first sign that the visitor is scrolling, or after a few seconds.
 */
export function followHash(): () => void {
  const id = decodeURIComponent(window.location.hash.slice(1))
  const main = document.querySelector('main')
  if (!id || !main) return () => {}

  const observer = new ResizeObserver(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }))
  const stop = () => {
    observer.disconnect()
    window.clearTimeout(timer)
    signs.forEach((sign) => window.removeEventListener(sign, stop))
  }
  const signs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
  const timer = window.setTimeout(stop, 4000)
  signs.forEach((sign) => window.addEventListener(sign, stop, { passive: true }))
  observer.observe(main)
  return stop
}
