import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import * as m from 'motion/react-m'
import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { certifications } from '@/data/certifications'
import { courses } from '@/data/courses'
import { honors } from '@/data/honors'
import { collectionLabel } from '@/data/i18n'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'
import type { ViewPath } from '@/data/types'
import { neighbours, splitView, titleOf } from '@/lib/catalog'
import { useI18n } from '@/lib/i18n'
import { closeView } from '@/lib/navigation'
import { overlayRoot, useOverlay } from '@/lib/overlay'
import { play } from '@/lib/sound'
import { ViewLink } from '../ViewLink'
import { CredentialDetail } from './CredentialDetail'
import { HonorDetail } from './HonorDetail'
import { ProjectDetail } from './ProjectDetail'
import { SkillDetail } from './SkillDetail'

const ease = [0.16, 1, 0.3, 1] as const

/** The window behind ?view=<collection>/<slug>. */
export default function DetailWindow({ view }: { view: ViewPath }) {
  const { t, pick } = useI18n()
  const panel = useOverlay<HTMLDivElement>(closeView)
  const content = useRef<HTMLDivElement>(null)
  const { collection } = splitView(view)
  const { previous, next } = neighbours(view)

  // A different item starts at its top, with the keyboard focus back on the window.
  useEffect(() => {
    play('open')
    content.current?.scrollTo({ top: 0 })
    panel.current?.focus({ preventScroll: true })
  }, [view, panel])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <m.div
        className="absolute inset-0 bg-canvas/80 backdrop-blur-md"
        onClick={closeView}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <m.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        tabIndex={-1}
        className="relative flex max-h-[calc(100dvh-20px)] w-full max-w-[70rem] flex-col overflow-hidden rounded-t-[22px] border border-b-0 border-line-strong/70 bg-surface shadow-[0_40px_120px_-20px_#000] outline-none sm:max-h-[calc(100dvh-48px)] sm:rounded-[22px] sm:border-b"
        initial={{ opacity: 0, y: 44, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.99 }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line py-2 pr-2 pl-5 sm:pl-8">
          <p className="text-[0.9375rem] text-muted">{pick(collectionLabel[collection])}</p>
          <div className="flex items-center gap-1">
            <StepLink view={previous} label={t('previousItem')}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </StepLink>
            <StepLink view={next} label={t('nextItem')}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </StepLink>
            <button
              type="button"
              onClick={closeView}
              aria-label={t('close')}
              title={t('close')}
              className="ml-1 grid size-11 place-items-center rounded-xl text-ink transition hover:bg-panel-2 active:scale-95"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div ref={content} className="overflow-y-auto overscroll-contain">
          <DetailContent view={view} />
        </div>
      </m.div>
    </div>,
    overlayRoot(),
  )
}

function StepLink({ view, label, children }: { view: ViewPath; label: string; children: ReactNode }) {
  const { pick } = useI18n()
  const title = titleOf(view)
  const text = title ? `${label}: ${pick(title)}` : label
  return (
    <ViewLink
      view={view}
      aria-label={text}
      title={text}
      className="grid size-11 place-items-center rounded-xl text-muted transition hover:bg-panel-2 hover:text-ink active:scale-95"
    >
      {children}
    </ViewLink>
  )
}

function DetailContent({ view }: { view: ViewPath }) {
  const { pick, date } = useI18n()
  const { collection, slug } = splitView(view)

  switch (collection) {
    case 'projects': {
      const project = projects.find((item) => item.slug === slug)
      return project && <ProjectDetail project={project} />
    }
    case 'certifications': {
      const item = certifications.find((entry) => entry.slug === slug)
      return item && <CredentialDetail {...item} title={pick(item.title)} when={date(item.date)} />
    }
    case 'courses': {
      const item = courses.find((entry) => entry.slug === slug)
      return item && <CredentialDetail {...item} when={date(item.date)} />
    }
    case 'skills': {
      const skill = skills.find((item) => item.slug === slug)
      return skill && <SkillDetail skill={skill} />
    }
    case 'honors': {
      const honor = honors.find((item) => item.slug === slug)
      return honor && <HonorDetail honor={honor} />
    }
  }
}
