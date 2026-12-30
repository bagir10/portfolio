import { ChevronDown, GitBranch, Mail, UserRound } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { ContributionDots } from '@/components/ContributionDots'
import { CountUp } from '@/components/CountUp'
import { ExternalLink } from '@/components/ExternalLink'
import { Portrait } from '@/components/Portrait'
import { certifications } from '@/data/certifications'
import { courses } from '@/data/courses'
import { experience } from '@/data/experience'
import { honors } from '@/data/honors'
import type { UiKey } from '@/data/i18n'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'
import type { SectionId } from '@/data/types'
import { cn } from '@/lib/cn'
import { useContributions } from '@/lib/github'
import { useI18n } from '@/lib/i18n'

/** Counted from the data files, so the numbers always match what is on the page. */
const metrics: { value: number; label: UiKey; to: SectionId }[] = [
  { value: projects.length, label: 'metricProjects', to: 'projects' },
  { value: certifications.length, label: 'metricCertifications', to: 'certifications' },
  { value: courses.length, label: 'metricCourses', to: 'courses' },
  { value: honors.length, label: 'metricHonors', to: 'honors' },
  { value: experience.length, label: 'metricRoles', to: 'experience' },
  { value: skills.length, label: 'metricSkills', to: 'skills' },
]

export function Overview() {
  const { t, pick, lang } = useI18n()
  const [first, last] = profile.nameParts[lang]
  const [field, focus] = pick(profile.tagline).split(' | ')

  return (
    <section id="overview" aria-labelledby="hero-name">
      <div id="hero" className="overflow-x-clip pt-(--header)">
        <div className="sheet">
          <div className="hero grid grid-cols-1">
            <div className="hero-stage md:col-start-1 md:row-start-1">
              <Portrait />
            </div>

            <h1 id="hero-name" className="hero-name enter-name relative z-10 -mt-[0.5em] text-ink md:-mt-[0.7em]">
              <span className="block md:inline-block">{first}</span>{' '}
              <span className="block md:inline-block">{last}</span>
            </h1>

            {/* On wide screens this block sits over the stage, just above the letters of the name. */}
            <div className="relative z-10 mt-7 md:col-start-1 md:row-start-1 md:mt-0 md:max-w-[33cqw] md:self-end md:[@media(max-height:800px)]:max-w-[41cqw] md:pb-[calc(8.6cqw+clamp(0.75rem,5.5svh,4.5rem))]">
              <p className="inline-flex items-center gap-3 rounded-full border border-line bg-surface/70 py-2 pr-4 pl-3.5 text-[0.9375rem] font-medium backdrop-blur">
                <span className="pulse-dot" aria-hidden="true" />
                {pick(profile.availability)}
              </p>
              <p className="mt-5 font-display text-[clamp(1.25rem,0.9rem+1.2vw,1.875rem)] leading-[1.22] font-medium tracking-[-0.025em] md:mt-6">
                {field} <span className="text-accent">|</span> <span className="text-muted">{focus}</span>
              </p>
            </div>
          </div>

          <ul className="mt-9 grid grid-cols-3 border-t border-l border-line md:mt-[clamp(1.5rem,3.4svh,2.75rem)] md:grid-cols-6">
            {metrics.map(({ value, label, to }) => (
              <li key={to} className="border-r border-b border-line">
                <a
                  href={`#${to}`}
                  className="group relative block h-full px-3 py-3.5 transition-colors hover:bg-accent-fill sm:px-5 md:py-4"
                >
                  <span className="block font-display text-[clamp(1.75rem,1.2rem+1.7vw,2.75rem)] leading-none font-semibold tracking-[-0.04em] transition-colors group-hover:text-accent">
                    <CountUp value={value} />
                  </span>
                  <span className="mt-2 block text-[0.8125rem] leading-tight text-muted sm:text-[0.9375rem]">
                    {t(label)}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-7 py-7 md:py-[clamp(1.25rem,3svh,2.25rem)] lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <ActivityStrip />
            <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:flex">
              <a href={profile.contact.mailto} className="btn btn-primary col-span-2">
                <Mail className="size-[1.125rem]" aria-hidden="true" />
                {t('contactMe')}
              </a>
              <ExternalLink href={profile.contact.linkedin} className="btn">
                <UserRound className="size-[1.125rem] text-muted" aria-hidden="true" />
                LinkedIn
              </ExternalLink>
              <ExternalLink href={profile.contact.github} className="btn">
                <GitBranch className="size-[1.125rem] text-muted" aria-hidden="true" />
                GitHub
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="sheet relative py-[clamp(3.5rem,7vw,6.5rem)]">
          <span className="mark -top-[5px] left-[calc(var(--gutter)-4px)]" aria-hidden="true" />
          <span className="mark -top-[5px] right-[calc(var(--gutter)-4px)]" aria-hidden="true" />
          <Bio />
          <Facts />
        </div>
      </div>
    </section>
  )
}

function ActivityStrip() {
  const { t } = useI18n()
  const { total, days } = useContributions()
  return (
    <div className="w-full min-w-0 lg:max-w-[34rem]">
      <p className="mb-3 flex items-center gap-2.5 text-[0.9375rem] text-muted">
        <GitBranch className="size-4" aria-hidden="true" />
        <ExternalLink href={profile.contact.github} className="transition-colors hover:text-ink">
          <strong className="font-semibold text-ink tabular-nums">{total}</strong> {t('contributions')}
        </ExternalLink>
      </p>
      <a href="#github" className="block opacity-90 transition-opacity hover:opacity-100">
        <ContributionDots days={days} label={`${total} ${t('contributions')}`} className="block w-full" />
      </a>
    </div>
  )
}

function Bio() {
  const { t, pick } = useI18n()
  const [open, setOpen] = useState(false)
  return (
    <div className="max-w-[60rem]">
      <p className="font-display text-[clamp(1.375rem,0.95rem+1.7vw,2.25rem)] leading-[1.3] font-normal tracking-[-0.025em]">
        {pick(profile.bio.short)}
      </p>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id="bio-full"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="max-w-[48rem] pt-6 text-lg leading-relaxed text-muted">{pick(profile.bio.full)}</p>
          </m.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="bio-full"
        onClick={() => setOpen(!open)}
        className="mt-6 inline-flex items-center gap-2 py-2 font-medium text-ink transition-colors hover:text-accent"
      >
        {t(open ? 'showLess' : 'readMore')}
        <ChevronDown
          className={cn('size-4 text-accent transition-transform duration-500', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}

function Facts() {
  const { pick } = useI18n()
  return (
    <dl className="mt-[clamp(2.5rem,5vw,4.5rem)] grid border-t border-l border-line sm:grid-cols-2 xl:grid-cols-[1.35fr_1fr_1.2fr_1fr]">
      {profile.facts.map((fact) => (
        <div key={fact.label.en} className="border-r border-b border-line p-5 sm:p-6">
          <dt className="text-[0.9375rem] text-faint">{pick(fact.label)}</dt>
          <dd className="mt-2.5">
            <p className="leading-snug font-medium">{pick(fact.value)}</p>
            {fact.details.length > 0 && (
              <ul className="data mt-3 space-y-1 text-muted">
                {fact.details.map((detail) => (
                  <li key={detail.en}>{pick(detail)}</li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
