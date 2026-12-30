import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { PlainTile } from '@/artwork/PlainTile'
import { CubeProgress } from '@/components/CubeProgress'
import { ExternalLink } from '@/components/ExternalLink'
import { IssuerBadge } from '@/components/IssuerBadge'
import { Section } from '@/components/Section'
import { SmartImage } from '@/components/SmartImage'
import { ViewLink } from '@/components/ViewLink'
import { certifications, type Certification } from '@/data/certifications'
import { useI18n } from '@/lib/i18n'

export default function Certifications() {
  const { t } = useI18n()
  return (
    <Section id="certifications" title={t('certificationsTitle')} intro={t('certificationsIntro')}>
      <ul>
        {certifications.map((item) => (
          <li key={item.slug} className="border-t border-line py-10 last:border-b md:py-14">
            <CertificationCard item={item} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

function CertificationCard({ item }: { item: Certification }) {
  const { t, pick, date } = useI18n()
  const view = `certifications/${item.slug}` as const
  const title = pick(item.title)

  return (
    <article className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] md:gap-10 lg:gap-16">
      <ViewLink view={view} aria-label={`${t('viewCertificate')}: ${title}`} className="certificate group self-start">
        <SmartImage
          image={item.image}
          thumb={item.thumb}
          ratio={item.ratio}
          alt=""
          sizes="(min-width: 90rem) 620px, (min-width: 48rem) 44vw, 92vw"
          className="certificate-image"
          fallback={<PlainTile>{item.badge}</PlainTile>}
        />
      </ViewLink>

      <div className="flex flex-col">
        <h3 className="text-[clamp(1.5rem,1.1rem+1.5vw,2.375rem)] leading-[1.12] font-semibold tracking-[-0.03em]">
          {title}
        </h3>
        <p className="mt-5 flex items-center gap-3.5 text-muted">
          <IssuerBadge text={item.badge} />
          {pick(item.issuer)}
        </p>
        <p className="mt-5 max-w-[40rem] leading-relaxed text-muted">{pick(item.summary)}</p>

        {item.courses && <Specialization courses={item.courses} view={view} />}

        <dl className="data mt-7 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2.5">
          <dt className="text-faint">{t('completed')}</dt>
          <dd>{date(item.date)}</dd>
          {item.credentialId && (
            <>
              <dt className="text-faint">{t('credentialId')}</dt>
              <dd className="break-all">{item.credentialId}</dd>
            </>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {item.verifyUrl && (
            <ExternalLink href={item.verifyUrl} className="btn btn-small">
              {t('verifyCredential')}
              <ArrowUpRight className="size-4 text-accent" aria-hidden="true" />
            </ExternalLink>
          )}
          <ViewLink view={view} className="btn btn-small">
            {t('viewDetails')}
          </ViewLink>
        </div>
      </div>
    </article>
  )
}

/** Cubes and course chips are tied together: pointing at a chip lifts its cube. */
function Specialization({ courses, view }: { courses: string[]; view: `certifications/${string}` }) {
  const { t } = useI18n()
  const [lifted, setLifted] = useState<number>()
  const status = `${courses.length} / ${courses.length} ${t('courseWord')}`
  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div className="w-full max-w-[17.5rem]">
          <CubeProgress count={courses.length} lifted={lifted} label={status} />
        </div>
        <p className="data pb-1 text-ink" aria-hidden="true">
          {status}
        </p>
      </div>
      <ol className="mt-5 flex flex-wrap gap-2" aria-label={t('coursesInside')}>
        {courses.map((course, index) => (
          <li key={course}>
            <ViewLink
              view={view}
              className="pill"
              onPointerEnter={() => setLifted(index)}
              onPointerLeave={() => setLifted(undefined)}
              onFocus={() => setLifted(index)}
              onBlur={() => setLifted(undefined)}
            >
              <span className="mr-2 font-mono text-[0.8125rem] text-accent">{index + 1}</span>
              {course}
            </ViewLink>
          </li>
        ))}
      </ol>
    </div>
  )
}
