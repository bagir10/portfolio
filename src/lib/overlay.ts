import { useIsPresent } from 'motion/react'
import { useEffect, useEffectEvent, useRef } from 'react'

export const overlayRoot = () => document.getElementById('overlays') ?? document.body

/**
 * Everything a dialog owes the visitor: the page behind it stops scrolling and cannot be
 * reached by Tab, Escape closes it, and focus returns to where it was.
 */
export function useOverlay<T extends HTMLElement>(onClose: () => void) {
  const ref = useRef<T>(null)
  const present = useIsPresent()
  const close = useEffectEvent(onClose)

  useEffect(() => {
    if (!present) return
    const page = document.getElementById('root')
    const opener = document.activeElement
    const { style } = document.documentElement

    page?.setAttribute('inert', '')
    style.overflow = 'hidden'
    ref.current?.focus({ preventScroll: true })

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      close()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      page?.removeAttribute('inert')
      style.overflow = ''
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [present])

  return ref
}
