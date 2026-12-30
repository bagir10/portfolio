import { ArrowUpRight, GitBranch } from 'lucide-react'
import { useState } from 'react'
import { ContributionDots } from '@/components/ContributionDots'
import { CountUp } from '@/components/CountUp'
import { ExternalLink } from '@/components/ExternalLink'
import { Section } from '@/components/Section'
import type { ContributionDay } from '@/data/github'
import { monthShort } from '@/data/i18n'
import { profile } from '@/data/profile'
import { activityLevels, toWeeks, useContributions } from '@/lib/github'
import { useI18n } from '@/lib/i18n'

export default function GitHub() {
  const { t, lang, date } = useI18n()
  const { source, asOf, total, days, busiest } = useContributions()
  const [pointed, setPointed] = useState<ContributionDay>()
  const weeks = toWeeks(days)

  const describe = (day: ContributionDay) =>
    day.count === 0
      ? t('noContributions')
      : `${day.count} ${t(day.count === 1 ? 'contributionOne' : 'contributionMany')}`

  // A month is named above its first full week, unless the next name would touch it.
  const labels = weeks.flatMap((week, column) => {
    const first = week.find((day) => day?.date.endsWith('-01'))
    if (!first || column > weeks.length - 3) return []
    return [{ column, text: monthShort(Number(first.date.slice(5, 7)), lang) }]
  })
  const shown = pointed ?? busiest
  const summary = `${t('heatmapLabel')}: ${total} ${t('contributions')}`

  return (
    <Section id="github" title={t('githubTitle')}>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-display text-[clamp(3.25rem,2rem+5vw,6rem)] leading-none font-semibold tracking-[-0.055em]">
            <CountUp value={total} />
          </span>
          <span className="text-lg text-muted">{t('contributions')}</span>
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="data inline-flex h-10 items-center rounded-[10px] bg-accent px-3.5 font-bold text-canvas">
            {asOf.slice(0, 4)}
          </span>
          <ExternalLink href={profile.contact.github} className="btn btn-small">
            <GitBranch className="size-4 text-muted" aria-hidden="true" />
            {t('githubProfile')}
            <ArrowUpRight className="size-4 text-accent" aria-hidden="true" />
          </ExternalLink>
          <ExternalLink href={profile.contact.githubRepos} className="btn btn-small">
            {t('allRepositories')}
          </ExternalLink>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <div
          className="data relative mb-2 h-5 text-[clamp(0.625rem,0.5rem+0.4vw,0.8125rem)] text-faint"
          aria-hidden="true"
        >
          {labels.map(({ column, text }) => (
            <span key={column} className="absolute top-0" style={{ left: `${(column / weeks.length) * 100}%` }}>
              {text}
            </span>
          ))}
        </div>
        <ContributionDots
          days={days}
          label={summary}
          selected={pointed?.date}
          onSelect={setPointed}
          className="block w-full touch-pan-y"
        />
        <ul className="sr-only">
          {days
            .filter((day) => day.count > 0)
            .map((day) => (
              <li key={day.date}>
                {date(day.date)}: {describe(day)}
              </li>
            ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p className="min-h-6 text-[0.9375rem]">
          {shown && (
            <>
              <span className="text-muted">
                {pointed ? date(shown.date) : `${t('busiestDay')}, ${date(shown.date)}`}:{' '}
              </span>
              {describe(shown)}
            </>
          )}
        </p>
        <div className="flex items-center gap-2.5 text-[0.9375rem] text-muted" aria-hidden="true">
          {t('less')}
          <svg viewBox="0 0 66 12" className="h-3 w-[66px]">
            {activityLevels.map(({ fill, radius }, index) => (
              <circle key={fill} cx={7 + index * 13} cy="6" r={radius} fill={fill} />
            ))}
          </svg>
          {t('more')}
        </div>
      </div>
      <p className="mt-3 text-[0.875rem] text-faint">
        {source === 'live' ? t('liveData') : `${t('snapshotData')} ${date(asOf)}`}
      </p>
    </Section>
  )
}
