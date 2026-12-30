import { ArrowUpRight } from 'lucide-react'
import { PlainTile } from '@/artwork/PlainTile'
import type { Localized, Pictured } from '@/data/types'
import { useI18n } from '@/lib/i18n'
import { CubeProgress } from '../CubeProgress'
import { ExternalLink } from '../ExternalLink'
import { IssuerBadge } from '../IssuerBadge'
import { CertificateImage } from './CertificateImage'
import { Block, DetailLayout, DetailTitle, FactList, SkillPills } from './parts'

interface CredentialDetailProps extends Pictured {
  title: string
  subtitle?: Localized
  issuer: Localized
  badge: string
  /** Ready to show, in the current language. */
  when: string
  credentialId?: string
  verifyUrl?: string
  signedBy?: Localized
  summary: Localized
  courses?: string[]
  skills: string[]
}

/** Certifications and courses share one layout. */
export function CredentialDetail(props: CredentialDetailProps) {
  const { t, pick } = useI18n()
  const { title, subtitle, issuer, badge, when, credentialId, verifyUrl, signedBy, summary, courses, skills } = props
  const status = courses && `${courses.length} / ${courses.length} ${t('courseWord')}`
  return (
    <DetailLayout
      media={
        <CertificateImage
          image={props.image}
          thumb={props.thumb}
          ratio={props.ratio}
          alt={`${title}, ${pick(issuer)}`}
          fallback={<PlainTile>{badge}</PlainTile>}
        />
      }
      main={
        courses && (
          <>
            <h3 className="font-sans text-[0.9375rem] font-medium text-faint">{t('coursesInside')}</h3>
            <div className="mt-5 grid items-center gap-7 sm:grid-cols-[14rem_1fr]">
              <div>
                <CubeProgress count={courses.length} label={status ?? ''} />
                <p className="data mt-3" aria-hidden="true">
                  {status}
                </p>
              </div>
              <ol className="border-t border-line">
                {courses.map((course, index) => (
                  <li key={course} className="flex gap-4 border-b border-line py-2.5 leading-snug">
                    <span className="data pt-px text-accent">{index + 1}</span>
                    {course}
                  </li>
                ))}
              </ol>
            </div>
          </>
        )
      }
      side={
        <>
          <DetailTitle>{title}</DetailTitle>
          {subtitle && <p className="mt-2 text-lg leading-snug text-muted">{pick(subtitle)}</p>}
          <p className="mt-5 flex items-center gap-3.5 text-muted">
            <IssuerBadge text={badge} />
            {pick(issuer)}
          </p>
          <p className="mt-5 leading-relaxed text-muted">{pick(summary)}</p>
          <FactList
            rows={[
              [t('completed'), <span className="data text-[0.875rem]">{when}</span>],
              [
                t('credentialId'),
                credentialId && <span className="data text-[0.875rem] break-all">{credentialId}</span>,
              ],
              [t('signedBy'), signedBy && pick(signedBy)],
            ]}
          />
          <Block title={t('skillsUsed')}>
            <SkillPills slugs={skills} />
          </Block>
          {verifyUrl && (
            <ExternalLink href={verifyUrl} className="btn btn-primary mt-8 w-full">
              {t('verifyCredential')}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ExternalLink>
          )}
        </>
      }
    />
  )
}
