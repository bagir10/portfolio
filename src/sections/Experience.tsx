import { MapPin } from 'lucide-react'
import { useScroll, useSpring } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Section } from '@/components/Section'
import { ViewLink } from '@/components/ViewLink'
import { experience } from '@/data/experience'
import { useI18n } from '@/lib/i18n'

export default function Experience() {
  const { t, pick } = useI18n()
  const list = useRef<HTMLOListElement>(null)
  // The blue part of the line follows the reading position.
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 62%', 'end 62%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 36, restDelta: 0.001 })

  return (
    <Section id="experience" title={t('experienceTitle')} intro={t('experienceIntro')}>
      <ol ref={list} className="relative">
        <span aria-hidden="true" className="absolute top-3 bottom-3 left-[5px] w-px bg-line md:left-[calc(27%+5px)]" />
        <m.span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[5px] w-px origin-top bg-accent md:left-[calc(27%+5px)]"
          style={{ scaleY: progress }}
        />
        {experience.map((entry) => (
          <li
            key={entry.slug}
            className="relative grid pb-16 pl-9 last:pb-0 md:grid-cols-[27%_1fr] md:pb-20 md:pl-0 lg:pb-24"
          >
            <div className="md:pr-8">
              <p className="data text-[0.9375rem] text-ink">{pick(entry.period)}</p>
              {entry.place && (
                <p className="mt-2 flex items-center gap-2 text-[0.9375rem] text-faint">
                  <MapPin className="size-4" aria-hidden="true" />
                  {pick(entry.place)}
                </p>
              )}
            </div>

            <span
              aria-hidden="true"
              className="absolute top-[7px] left-0 size-[11px] rounded-full bg-accent ring-[6px] ring-canvas md:left-[27%]"
            />

            <div className="mt-4 md:mt-0 md:pl-14 lg:pl-20">
              <h3 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
                {pick(entry.role)}
              </h3>
              <p className="mt-2 text-lg text-muted">{pick(entry.organization)}</p>
              <ul className="mt-6 max-w-[46rem] space-y-3">
                {entry.points.map((point) => (
                  <li key={point.en} className="relative pl-6 leading-relaxed">
                    <span className="absolute top-[0.72em] left-0 h-px w-3 bg-line-strong" aria-hidden="true" />
                    {pick(point)}
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label={t('skillsUsed')}>
                {entry.skills.map(({ label, skill }) => (
                  <li key={label.en}>
                    <ViewLink view={`skills/${skill}`} className="pill">
                      {pick(label)}
                    </ViewLink>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
