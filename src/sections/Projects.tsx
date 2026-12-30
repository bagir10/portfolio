import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react'
import { ProjectArt } from '@/artwork/ProjectArt'
import { Carousel } from '@/components/Carousel'
import { ExternalLink } from '@/components/ExternalLink'
import { Section } from '@/components/Section'
import { SmartImage } from '@/components/SmartImage'
import { ViewLink } from '@/components/ViewLink'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { useI18n } from '@/lib/i18n'

const featured = projects.filter((project) => project.featured)

export default function Projects() {
  const { t, pick } = useI18n()

  return (
    <Section id="projects" title={t('projectsTitle')} intro={t('projectsIntro')}>
      <Carousel
        items={featured}
        label={t('featuredProjects')}
        itemClassName="w-[min(84vw,29rem)]"
        renderItem={(project, { copy, near }) => (
          <ViewLink
            view={`projects/${project.slug}`}
            tabIndex={copy ? -1 : undefined}
            className="card group flex h-full flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
              <div className="size-full transition-transform duration-700 ease-studio group-hover:scale-[1.035]">
                <SmartImage
                  image={project.image}
                  thumb={project.thumb}
                  alt=""
                  eager={near}
                  sizes="464px"
                  className="size-full object-cover"
                  fallback={<ProjectArt art={project.art} />}
                />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl leading-tight font-semibold tracking-[-0.025em]">{pick(project.title)}</h3>
                <CommitBadge count={project.commits} />
              </div>
              <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{pick(project.summary)}</p>
            </div>
          </ViewLink>
        )}
      />

      <div className="mt-[clamp(4rem,8vw,7rem)]">
        <h3 className="text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-tight font-semibold tracking-[-0.03em]">
          {t('reposTitle')}
        </h3>
        <p className="mt-3 text-lg text-muted">{t('reposIntro')}</p>
        <ul className="mt-8 border-t border-line">
          {projects.map((project) => (
            <li key={project.slug} className="border-b border-line">
              <ExternalLink
                href={`${profile.contact.github}/${project.repo}`}
                className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-5 transition-[padding] duration-500 ease-studio hover:pl-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.7fr)_7rem_7rem_auto]"
              >
                <span className="min-w-0 font-mono text-[0.9375rem] font-medium break-words transition-colors group-hover:text-accent">
                  {project.repo}
                </span>
                <span className="col-start-1 min-w-0 text-[0.9375rem] leading-snug text-muted lg:col-start-auto">
                  {pick(project.title) === project.repo ? pick(project.summary) : pick(project.title)}
                </span>
                <span className="data hidden text-muted lg:block">{project.language}</span>
                <span className="data hidden text-muted lg:block">
                  {project.commits} {t('commits')}
                </span>
                <ArrowUpRight
                  className="col-start-2 row-span-2 row-start-1 size-5 text-faint transition duration-500 ease-studio group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent lg:col-start-auto lg:row-span-1"
                  aria-hidden="true"
                />
              </ExternalLink>
            </li>
          ))}
        </ul>
        <ExternalLink href={profile.contact.githubRepos} className="link-rule mt-8 inline-block font-medium">
          {t('allRepositories')}
        </ExternalLink>
      </div>
    </Section>
  )
}

function CommitBadge({ count }: { count: number }) {
  const { t } = useI18n()
  return (
    <span className="data mt-px inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-raised px-2.5 py-1 text-[0.75rem] text-muted">
      <GitCommitHorizontal className="size-3.5 text-accent" aria-hidden="true" />
      {count} {t('commits')}
    </span>
  )
}
