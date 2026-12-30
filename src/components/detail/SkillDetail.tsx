import { PlainTile } from '@/artwork/PlainTile'
import { certifications } from '@/data/certifications'
import { courses } from '@/data/courses'
import { experience } from '@/data/experience'
import { honors } from '@/data/honors'
import { projects } from '@/data/projects'
import type { Skill, SkillSource } from '@/data/skills'
import { gpa, transcript } from '@/data/transcript'
import type { ViewPath } from '@/data/types'
import { useI18n } from '@/lib/i18n'
import { Rich } from '../Rich'
import { SkillIcon } from '../SkillIcon'
import { Block, DetailLayout, DetailTitle, RelatedRow } from './parts'

export function SkillDetail({ skill }: { skill: Skill }) {
  const { t, pick } = useI18n()
  return (
    <DetailLayout
      media={
        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line">
          <PlainTile>
            <SkillIcon name={skill.icon} className="size-24" />
          </PlainTile>
        </div>
      }
      side={
        <>
          <DetailTitle>{pick(skill.name)}</DetailTitle>
          <p className="mt-2 text-lg leading-snug text-muted">{pick(skill.via)}</p>
          <p className="mt-5 leading-relaxed">
            <Rich text={pick(skill.summary)} />
          </p>
          <Block title={t('whereFrom')}>
            <ul className="divide-y divide-line border-y border-line">
              {skill.sources.map((source) => (
                <li key={source}>
                  <SourceRow source={source} />
                </li>
              ))}
            </ul>
          </Block>
        </>
      }
    />
  )
}

/** Turns an address such as "courses/data-science" into a title, a note and a link. */
function SourceRow({ source }: { source: SkillSource }) {
  const { t, pick, date, decimal } = useI18n()
  const [kind, slug] = source.split('/')

  switch (kind) {
    case 'projects': {
      const item = projects.find((entry) => entry.slug === slug)
      return item && <RelatedRow title={pick(item.title)} note={item.repo} view={source as ViewPath} />
    }
    case 'certifications': {
      const item = certifications.find((entry) => entry.slug === slug)
      return (
        item && (
          <RelatedRow
            title={pick(item.title)}
            note={`${pick(item.issuer)}, ${date(item.date)}`}
            view={source as ViewPath}
          />
        )
      )
    }
    case 'courses': {
      const item = courses.find((entry) => entry.slug === slug)
      return (
        item && (
          <RelatedRow title={item.title} note={`${pick(item.issuer)}, ${date(item.date)}`} view={source as ViewPath} />
        )
      )
    }
    case 'honors': {
      const item = honors.find((entry) => entry.slug === slug)
      return item && <RelatedRow title={pick(item.title)} note={pick(item.period)} view={source as ViewPath} />
    }
    case 'experience': {
      const item = experience.find((entry) => entry.slug === slug)
      return (
        item && (
          <RelatedRow
            title={pick(item.role)}
            note={`${pick(item.organization)}, ${pick(item.period)}`}
            section="experience"
          />
        )
      )
    }
    default: {
      if (slug === 'overall') {
        return (
          <RelatedRow
            title={t('transcriptTitle')}
            note={`${pick(gpa.overall.label)} ${decimal(gpa.overall.value)}/100`}
            section="skills"
          />
        )
      }
      const row = transcript.find((entry) => entry.id === slug)
      return (
        row && (
          <RelatedRow
            title={`${pick(row.subject)}, ${row.score}/${row.letter}`}
            note={t('transcriptTitle')}
            section="skills"
          />
        )
      )
    }
  }
}
