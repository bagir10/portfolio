import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { skills } from '@/data/skills'
import type { SectionId, ViewPath } from '@/data/types'
import { useI18n } from '@/lib/i18n'
import { goToSection } from '@/lib/navigation'
import { ViewLink } from '../ViewLink'

/**
 * On wide screens two columns: picture and long text on the left, facts on the right.
 * On phones one column: picture, title and facts, long text.
 */
export function DetailLayout({ media, main, side }: { media: ReactNode; main?: ReactNode; side: ReactNode }) {
  return (
    <div className="grid lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <div className="min-w-0 p-4 sm:p-6">{media}</div>
      <div className="min-w-0 border-t border-line px-5 py-7 sm:px-8 sm:py-9 lg:row-span-2 lg:border-t-0 lg:border-l">
        {side}
      </div>
      {main && <div className="min-w-0 border-t border-line px-5 py-7 sm:px-8 sm:py-9">{main}</div>}
    </div>
  )
}

export function DetailTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      id="detail-title"
      className="text-[clamp(1.5rem,1.15rem+1.3vw,2.125rem)] leading-[1.12] font-semibold tracking-[-0.03em]"
    >
      {children}
    </h2>
  )
}

/** Label and value rows; empty values are skipped. */
export function FactList({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="mt-7 border-t border-line">
      {rows
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3 text-[0.9375rem]">
            <dt className="text-faint">{label}</dt>
            <dd className="min-w-0 leading-snug">{value}</dd>
          </div>
        ))}
    </dl>
  )
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-8">
      <h3 className="font-sans text-[0.9375rem] font-medium text-faint">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  )
}

export function SkillPills({ slugs }: { slugs: string[] }) {
  const { pick } = useI18n()
  return (
    <ul className="flex flex-wrap gap-2">
      {slugs.map((slug) => {
        const skill = skills.find((item) => item.slug === slug)
        return (
          skill && (
            <li key={slug}>
              <ViewLink view={`skills/${slug}`} className="pill">
                {pick(skill.name)}
              </ViewLink>
            </li>
          )
        )
      })}
    </ul>
  )
}

/** One row in a list of related things: another detail window, or a section of the page. */
export function RelatedRow({
  title,
  note,
  ...target
}: {
  title: string
  note?: string
} & ({ view: ViewPath } | { section: SectionId })) {
  const body = (
    <>
      <span className="min-w-0">
        <span className="block leading-snug font-medium transition-colors group-hover:text-accent">{title}</span>
        {note && <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{note}</span>}
      </span>
      <ArrowUpRight
        className="size-[1.125rem] shrink-0 text-faint transition-colors group-hover:text-accent"
        aria-hidden="true"
      />
    </>
  )
  const className = 'group flex items-center justify-between gap-5 py-3.5'
  if ('view' in target) {
    return (
      <ViewLink view={target.view} className={className}>
        {body}
      </ViewLink>
    )
  }
  return (
    <a
      href={`#${target.section}`}
      onClick={(event) => {
        event.preventDefault()
        goToSection(target.section)
      }}
      className={className}
    >
      {body}
    </a>
  )
}
