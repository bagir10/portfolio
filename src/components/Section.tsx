import type { ReactNode } from 'react'
import type { SectionId } from '@/data/types'

interface SectionProps {
  id: SectionId
  title: string
  intro?: string
  /** Buttons at the right end of the heading. */
  aside?: ReactNode
  children: ReactNode
}

/** One hairline on top, with small crosses where it meets the page edges, like a drawing sheet. */
export function Section({ id, title, intro, aside, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative border-t border-line">
      <div className="sheet relative py-[clamp(4.5rem,9vw,8.5rem)]">
        <span className="mark -top-[5px] left-[calc(var(--gutter)-4px)]" aria-hidden="true" />
        <span className="mark -top-[5px] right-[calc(var(--gutter)-4px)]" aria-hidden="true" />
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <h2 id={`${id}-title`} className="section-title">
              {title}
            </h2>
            {intro && <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-balance text-muted">{intro}</p>}
          </div>
          {aside}
        </header>
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">{children}</div>
      </div>
    </section>
  )
}
