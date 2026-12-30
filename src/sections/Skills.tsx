import { ChevronDown } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { Section } from '@/components/Section'
import { SkillIcon } from '@/components/SkillIcon'
import { ViewLink } from '@/components/ViewLink'
import { skills } from '@/data/skills'
import { gpa, transcript } from '@/data/transcript'
import { cn } from '@/lib/cn'
import { useI18n } from '@/lib/i18n'

export default function Skills() {
  const { t, pick } = useI18n()
  return (
    <Section id="skills" title={t('skillsTitle')} intro={t('skillsIntro')}>
      <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <li key={skill.slug} className="border-r border-b border-line">
            <ViewLink
              view={`skills/${skill.slug}`}
              className="group relative flex h-full items-start gap-4 p-5 transition-colors duration-500 hover:bg-raised sm:p-6 lg:min-h-[7.25rem]"
            >
              <span
                className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-studio group-hover:scale-x-100"
                aria-hidden="true"
              />
              <SkillIcon
                name={skill.icon}
                className="mt-0.5 size-[1.375rem] shrink-0 text-faint transition-colors duration-500 group-hover:text-accent"
              />
              <div>
                <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.015em]">{pick(skill.name)}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-snug text-muted">{pick(skill.via)}</p>
              </div>
            </ViewLink>
          </li>
        ))}
      </ul>
      <Transcript />
    </Section>
  )
}

function Transcript() {
  const { t, pick, decimal } = useI18n()
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-6 rounded-2xl border border-line bg-surface">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="transcript"
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-5 rounded-2xl p-5 text-left transition-colors hover:bg-raised sm:px-6"
        >
          <span className="font-sans text-[1.0625rem] leading-snug font-semibold">{t('transcriptTitle')}</span>
          <span className="flex shrink-0 items-center gap-4">
            <span className="data hidden text-muted sm:block">{decimal(gpa.overall.value)}/100</span>
            <ChevronDown
              className={cn('size-5 text-accent transition-transform duration-500', open && 'rotate-180')}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id="transcript"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid border-t border-line lg:grid-cols-[1fr_20rem]">
              <ul className="px-5 py-3 sm:px-6">
                {transcript.map((row) => (
                  <li
                    key={row.id}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[1.1fr_1fr_5rem]"
                  >
                    <span className="leading-snug">{pick(row.subject)}</span>
                    <ScoreDots score={row.score} />
                    <span className="data text-right text-[0.9375rem]">
                      {row.score}/{row.letter}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-1 lg:border-t-0 lg:border-l">
                {[gpa.overall, gpa.year].map((item, index) => (
                  <div
                    key={item.label.en}
                    className={cn(
                      'p-5 sm:p-6',
                      index === 1 && 'border-t border-line sm:border-t-0 sm:border-l lg:border-t lg:border-l-0',
                    )}
                  >
                    <dt className="text-[0.9375rem] text-muted">{pick(item.label)}</dt>
                    <dd className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums">
                      {decimal(item.value)}
                      <span className="text-xl text-faint">/100</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** A score out of 100 as twenty dots. */
function ScoreDots({ score }: { score: number }) {
  return (
    <span className="col-span-2 row-start-2 flex gap-[3px] sm:col-span-1 sm:row-start-auto" aria-hidden="true">
      {Array.from({ length: 20 }, (_, index) => {
        const filled = Math.max(0, Math.min(1, (score - index * 5) / 5))
        return (
          <span key={index} className="relative size-[7px] overflow-hidden rounded-full bg-panel-2">
            <span className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${filled * 100}%` }} />
          </span>
        )
      })}
    </span>
  )
}
