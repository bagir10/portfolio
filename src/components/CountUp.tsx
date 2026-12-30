import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/lib/media'

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4)

/** Counts from zero to the value the first time it is seen. The markup always holds the real value. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useRef(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const element = ref.current
    if (!element || reduced || seen.current) return
    let frame = 0
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      seen.current = true
      const start = performance.now()
      const duration = 900 + Math.min(value, 60) * 12
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        element.textContent = String(Math.round(easeOut(progress) * value))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = String(value)
    }
  }, [value, reduced])

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}
