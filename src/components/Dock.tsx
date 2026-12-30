import { LayoutGrid } from 'lucide-react'
import { AnimatePresence, useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef } from 'react'
import { sections } from '@/data/i18n'
import type { SectionId } from '@/data/types'
import { cn } from '@/lib/cn'
import { useI18n } from '@/lib/i18n'
import { useScrollState } from '@/lib/scroll'

const ease = [0.16, 1, 0.3, 1] as const

/** Appears once the hero is behind: scroll progress, the sections, and the grid of all sections. */
export function Dock({ onOpenSections }: { onOpenSections: () => void }) {
  const { active, pastHero } = useScrollState()
  return (
    <AnimatePresence>
      {pastHero && <DockBar key="dock" active={active} onOpenSections={onOpenSections} />}
    </AnimatePresence>
  )
}

function DockBar({ active, onOpenSections }: { active: SectionId; onOpenSections: () => void }) {
  const { t, pick } = useI18n()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 })
  const scroller = useRef<HTMLDivElement>(null)

  // Keep the active section in the middle when the menu is wider than the screen.
  useEffect(() => {
    const box = scroller.current
    const link = box?.querySelector<HTMLElement>(`[data-section="${active}"]`)
    if (!box || !link) return
    box.scrollTo({ left: link.offsetLeft - (box.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <m.nav
      aria-label={t('dockNav')}
      className="pointer-events-none fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-center px-3"
      initial={{ y: 96, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 96, opacity: 0 }}
      transition={{ duration: 0.7, ease }}
    >
      <div className="pointer-events-auto relative flex max-w-full items-stretch overflow-hidden rounded-[20px] border border-line-strong/70 bg-glass/80 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        <span className="absolute inset-x-0 top-0 h-0.5 bg-line" aria-hidden="true" />
        <m.span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"
          style={{ scaleX: progress }}
        />
        <div
          ref={scroller}
          className="no-scrollbar relative overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_14px,#000_calc(100%-14px),transparent)]"
        >
          <ul className="flex w-max items-center gap-0.5 p-2 pt-2.5">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-section={id}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'block rounded-xl px-3.5 py-2.5 text-[0.9375rem] leading-tight whitespace-nowrap transition-colors',
                    active === id ? 'bg-panel-2 text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  {pick(label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onOpenSections}
          aria-haspopup="dialog"
          aria-label={t('allSections')}
          title={t('allSections')}
          className="m-2 mt-2.5 ml-0 grid w-11 shrink-0 place-items-center rounded-xl border border-line bg-panel text-ink transition hover:border-line-strong hover:bg-panel-2 active:scale-95"
        >
          <LayoutGrid className="size-[1.125rem]" aria-hidden="true" />
        </button>
      </div>
    </m.nav>
  )
}
