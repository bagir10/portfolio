import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useI18n } from '@/lib/i18n'
import { usePrefersReducedMotion } from '@/lib/media'

interface CarouselProps<Item extends { slug: string }> {
  items: Item[]
  label: string
  /**
   * `copy` is true for the repeats that make the loop endless; they are hidden from assistive tech.
   * `near` turns true shortly before the row scrolls into view: the moment to load its pictures.
   */
  renderItem: (item: Item, state: { copy: boolean; near: boolean }) => ReactNode
  /** Width of one card, as utility classes. */
  itemClassName: string
  /** Extra content at the left of the controls. */
  footer?: ReactNode
}

/** Pixels per second while the row moves by itself. */
const SPEED = 34

/**
 * An endless row that moves by itself and can still be swiped, wheeled, tabbed through,
 * paused and stepped. It rests while the pointer or the keyboard focus is on it, while it
 * is off screen, and by default for visitors who asked their system for less motion.
 */
export function Carousel<Item extends { slug: string }>({
  items,
  label,
  renderItem,
  itemClassName,
  footer,
}: CarouselProps<Item>) {
  const { t } = useI18n()
  const reduced = usePrefersReducedMotion()
  const [choice, setChoice] = useState<'play' | 'pause'>()
  const playing = choice ? choice === 'play' : !reduced
  /** Copies after the real cards; one more always stands before them. */
  const [copies, setCopies] = useState(1)
  const [near, setNear] = useState(false)
  // The real cards are set 0. Copies are added only when the row is about to be seen.
  const sets = near ? Array.from({ length: copies + 2 }, (_, index) => index - 1) : [0]

  const scroller = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  /** Length of one full set of cards, distance between two cards, and the page margin they line up with. */
  const size = useRef({ set: 0, step: 0, margin: 0 })
  const position = useRef(0)
  /** What is left of a step asked for with the arrows. */
  const remaining = useRef(0)
  /** The last scroll value set by this component; any other value means that the visitor scrolled. */
  const written = useRef(0)

  const measure = useCallback(() => {
    const box = scroller.current
    const children = list.current?.children
    if (!box || !children || children.length <= items.length) return
    const first = children[0] as HTMLElement
    const repeat = children[items.length] as HTMLElement
    const second = (children[1] ?? repeat) as HTMLElement
    const previous = size.current.set
    size.current = {
      set: repeat.offsetLeft - first.offsetLeft,
      step: second.offsetLeft - first.offsetLeft,
      margin: parseFloat(getComputedStyle(box).getPropertyValue('--gutter')) || 0,
    }
    const { set, margin } = size.current
    if (!set) return
    setCopies(Math.ceil(box.clientWidth / set))
    // Start on the real cards, so there is always a full set on both sides.
    position.current = previous ? (position.current / previous) * set : set - margin
    box.scrollLeft = position.current
    written.current = box.scrollLeft
  }, [items.length])

  useLayoutEffect(() => {
    measure()
    const box = scroller.current
    if (!box) return
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    return () => observer.disconnect()
  }, [measure, near, copies])

  useEffect(() => {
    const box = scroller.current
    if (!box) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '900px 0px' },
    )
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const box = scroller.current
    if (!box) return

    let frame = 0
    let last = 0
    let visible = false
    let hovered = false
    let touched = false
    let restUntil = 0

    const focused = () => box.contains(document.activeElement) && box.querySelector(':focus-visible') !== null

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      const seconds = Math.min((now - last) / 1000, 0.05)
      last = now
      const { set } = size.current
      if (!set) return

      if (Math.abs(box.scrollLeft - written.current) > 1.5) {
        position.current = box.scrollLeft
        remaining.current = 0
        restUntil = now + 1400
      }
      if (remaining.current !== 0) {
        const move = reduced ? remaining.current : remaining.current * (1 - Math.exp(-seconds * 8))
        const done = Math.abs(remaining.current) < 0.5
        position.current += done ? remaining.current : move
        remaining.current = done ? 0 : remaining.current - move
        restUntil = now + 1400
      } else if (playing && !hovered && !touched && now > restUntil && !focused()) {
        position.current += SPEED * seconds
      } else if (touched || Math.abs(box.scrollLeft - written.current) > 0.01) {
        // The visitor is still scrolling: follow, and leave the row alone.
        position.current = box.scrollLeft
        written.current = box.scrollLeft
        return
      }

      // Jump by one whole set when near either end; the picture stays the same.
      while (position.current >= set * 1.5) position.current -= set
      while (position.current < set * 0.5) position.current += set
      if (Math.abs(box.scrollLeft - position.current) > 0.05) box.scrollLeft = position.current
      written.current = box.scrollLeft
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden) return
      last = performance.now()
      written.current = box.scrollLeft
      frame = requestAnimationFrame(loop)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      box.toggleAttribute('data-resting', !visible)
      start()
    })
    observer.observe(box)

    const enter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hovered = true
    }
    const leave = () => {
      hovered = false
    }
    const touch = () => {
      touched = true
    }
    const release = () => {
      touched = false
      restUntil = performance.now() + 1400
    }

    box.addEventListener('pointerenter', enter)
    box.addEventListener('pointerleave', leave)
    box.addEventListener('touchstart', touch, { passive: true })
    box.addEventListener('touchend', release)
    box.addEventListener('touchcancel', release)
    document.addEventListener('visibilitychange', start)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      box.removeEventListener('pointerenter', enter)
      box.removeEventListener('pointerleave', leave)
      box.removeEventListener('touchstart', touch)
      box.removeEventListener('touchend', release)
      box.removeEventListener('touchcancel', release)
      document.removeEventListener('visibilitychange', start)
    }
  }, [playing, reduced])

  /** Brings the next or previous card to the page margin. */
  const step = (direction: 1 | -1) => {
    const { step: width, margin } = size.current
    if (!width) return
    const from = position.current + remaining.current + margin
    const index = direction === 1 ? Math.floor(from / width + 0.02) + 1 : Math.ceil(from / width - 0.02) - 1
    remaining.current = index * width - margin - position.current
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={scroller}
        data-resting=""
        className="no-scrollbar fade-edges -mx-(--gutter) overflow-x-auto overscroll-x-contain py-1"
      >
        <ul ref={list} className="flex w-max gap-4 md:gap-5">
          {sets.map((set) =>
            items.map((item) => (
              <li
                key={`${set}-${item.slug}`}
                className={`shrink-0 ${itemClassName}`}
                aria-hidden={set === 0 ? undefined : true}
              >
                {renderItem(item, { copy: set !== 0, near })}
              </li>
            )),
          )}
        </ul>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <div>{footer}</div>
        <div className="flex gap-2">
          <CarouselButton label={t(playing ? 'pause' : 'play')} onClick={() => setChoice(playing ? 'pause' : 'play')}>
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </CarouselButton>
          <CarouselButton label={t('previous')} onClick={() => step(-1)}>
            <ArrowLeft className="size-4" />
          </CarouselButton>
          <CarouselButton label={t('next')} onClick={() => step(1)}>
            <ArrowRight className="size-4" />
          </CarouselButton>
        </div>
      </div>
    </div>
  )
}

function CarouselButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-xl border border-line bg-raised text-ink transition hover:border-line-strong hover:bg-panel-2 active:scale-95"
    >
      {children}
    </button>
  )
}
