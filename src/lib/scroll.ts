import { useSyncExternalStore } from 'react'
import { sections } from '@/data/i18n'
import type { SectionId } from '@/data/types'

export interface ScrollState {
  active: SectionId
  /** The hero title has left the screen, so the header shows the name. */
  pastName: boolean
  /** The hero is behind, so the dock takes over from the header menu. */
  pastHero: boolean
}

let current: ScrollState = { active: 'overview', pastName: false, pastHero: false }
const listeners = new Set<() => void>()
let frame = 0

function measure() {
  frame = 0
  const height = window.innerHeight
  const line = height * 0.38

  let active: SectionId = 'overview'
  for (const { id } of sections) {
    const element = document.getElementById(id)
    if (element && element.getBoundingClientRect().top <= line) active = id
  }
  const root = document.documentElement
  if (root.scrollHeight - (window.scrollY + height) < 4 && window.scrollY > 0) active = 'contact'

  const name = document.getElementById('hero-name')
  const hero = document.getElementById('hero')
  const pastName = name ? name.getBoundingClientRect().bottom < 64 : false
  const pastHero = hero ? hero.getBoundingClientRect().bottom < height * 0.45 : false

  if (active !== current.active || pastName !== current.pastName || pastHero !== current.pastHero) {
    current = { active, pastName, pastHero }
    listeners.forEach((listener) => listener())
  }
}

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(measure)
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      frame = 0
    }
  }
}

export const useScrollState = () => useSyncExternalStore(subscribe, () => current)
