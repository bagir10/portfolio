import { ArrowUpRight } from 'lucide-react'
import { ProjectArt } from '@/artwork/ProjectArt'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/cn'
import { useI18n } from '@/lib/i18n'
import { ExternalLink } from '../ExternalLink'
import { Rich } from '../Rich'
import { SmartImage } from '../SmartImage'
import { Block, DetailLayout, DetailTitle, FactList, SkillPills } from './parts'

export function ProjectDetail({ project }: { project: Project }) {
  const { t, pick } = useI18n()
  return (
    <DetailLayout
      media={
        <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line">
          <SmartImage
            image={project.image}
            thumb={project.thumb}
            alt={pick(project.title)}
            eager
            sizes="(min-width: 64rem) 640px, 94vw"
            className="size-full object-cover"
            fallback={<ProjectArt art={project.art} />}
          />
        </div>
      }
      main={
        <>
          <h3 className="font-sans text-[0.9375rem] font-medium text-faint">{t('breakdown')}</h3>
          <ul className="mt-4 space-y-3.5">
            {project.highlights.map((point) => (
              <li key={point.en} className="relative pl-6 leading-relaxed">
                <span className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent" aria-hidden="true" />
                <Rich text={pick(point)} />
              </li>
            ))}
          </ul>
        </>
      }
      side={
        <>
          <DetailTitle>{pick(project.title)}</DetailTitle>
          <p className="mt-4 leading-relaxed text-muted">{pick(project.summary)}</p>
          <ul className="mt-6 grid gap-2.5" aria-label={t('links')}>
            {project.links.map((link, index) => (
              <li key={link.href}>
                <ExternalLink href={link.href} className={cn('btn btn-small w-full', index === 0 && 'btn-primary')}>
                  {pick(link.label)}
                  <ArrowUpRight className={cn('size-4', index > 0 && 'text-accent')} aria-hidden="true" />
                </ExternalLink>
                {(link.text || link.note) && (
                  <p className="mt-2 text-[0.875rem] leading-snug text-faint">
                    {link.text && <span className="data block break-all text-muted">{link.text}</span>}
                    {link.note && pick(link.note)}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <FactList
            rows={[
              [t('role'), project.role && pick(project.role)],
              [t('context'), project.context && pick(project.context)],
              [
                t('repository'),
                <span key="repo" className="data block text-[0.875rem] break-all">
                  {project.repo}
                  <span className="block text-muted">
                    {project.commits} {t('commits')}
                  </span>
                </span>,
              ],
              [
                t('mainLanguage'),
                <span key="language" className="data text-[0.875rem]">
                  {project.language}
                </span>,
              ],
            ]}
          />
          <Block title={t('stack')}>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((name) => (
                <li key={name} className="data rounded-lg border border-line bg-raised px-2.5 py-1">
                  {name}
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t('skillsUsed')}>
            <SkillPills slugs={project.skills} />
          </Block>
        </>
      }
    />
  )
}
