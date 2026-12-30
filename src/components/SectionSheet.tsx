import {
  Award,
  BadgeCheck,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  GitBranch,
  House,
  Mail,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react'
import * as m from 'motion/react-m'
import { createPortal } from 'react-dom'
import { sections } from '@/data/i18n'
import type { SectionId } from '@/data/types'
import { cn } from '@/lib/cn'
import { useI18n } from '@/lib/i18n'
import { goToSection } from '@/lib/navigation'
import { overlayRoot, useOverlay } from '@/lib/overlay'
import { useScrollState } from '@/lib/scroll'

const icons: Record<SectionId, LucideIcon> = {
  overview: House,
  experience: BriefcaseBusiness,
  projects: Boxes,
  certifications: BadgeCheck,
  courses: BookOpen,
  skills: Wrench,
  honors: Award,
  github: GitBranch,
  contact: Mail,
}

const ease = [0.16, 1, 0.3, 1] as const

/** Bottom sheet with all nine sections in a 3 x 3 grid. */
export function SectionSheet({ onClose }: { onClose: () => void }) {
  const { t, pick } = useI18n()
  const { active } = useScrollState()
  const panel = useOverlay<HTMLDivElement>(onClose)

  const go = (id: SectionId) => {
    onClose()
    goToSection(id)
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <m.div
        className="absolute inset-0 bg-canvas/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      />
      <m.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t('allSections')}
        tabIndex={-1}
        className="relative w-full max-w-[34rem] rounded-t-[24px] border border-b-0 border-line-strong/70 bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))] outline-none sm:mb-6 sm:rounded-[24px] sm:border-b"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '110%' }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="flex items-center justify-between pb-3 pl-2">
          <p className="font-display text-lg font-semibold tracking-[-0.02em]">{t('allSections')}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="grid size-11 place-items-center rounded-xl text-muted transition hover:bg-raised hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ul className="grid grid-cols-3 gap-2">
          {sections.map(({ id, label }) => {
            const Icon = icons[id]
            const current = active === id
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current ? 'true' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    go(id)
                  }}
                  className={cn(
                    'flex aspect-[1/0.86] flex-col justify-between rounded-2xl border p-3 transition-colors sm:p-4',
                    current
                      ? 'border-accent bg-accent text-canvas'
                      : 'border-line bg-raised text-ink hover:border-line-strong hover:bg-panel-2',
                  )}
                >
                  <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                  <span className="text-[0.8125rem] leading-tight font-medium sm:text-[0.9375rem]">{pick(label)}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </m.div>
    </div>,
    overlayRoot(),
  )
}
