import { HonorEmblem } from '@/artwork/HonorEmblem'
import { PlainTile } from '@/artwork/PlainTile'
import type { Honor } from '@/data/honors'
import { useI18n } from '@/lib/i18n'
import { CertificateImage } from './CertificateImage'
import { Block, DetailLayout, DetailTitle, FactList, SkillPills } from './parts'

export function HonorDetail({ honor }: { honor: Honor }) {
  const { t, pick } = useI18n()
  const title = pick(honor.title)
  return (
    <DetailLayout
      media={
        <CertificateImage
          image={honor.image}
          thumb={honor.thumb}
          ratio={honor.ratio}
          alt={title}
          fallback={
            honor.emblem ? (
              <HonorEmblem top={honor.emblem.top} bottom={pick(honor.emblem.bottom)} />
            ) : (
              <PlainTile>{honor.badge}</PlainTile>
            )
          }
        />
      }
      side={
        <>
          <DetailTitle>{title}</DetailTitle>
          <p className="mt-5 leading-relaxed text-muted">{pick(honor.summary)}</p>
          <FactList
            rows={[
              [t('date'), <span className="data text-[0.875rem]">{pick(honor.period)}</span>],
              [t('issuer'), pick(honor.issuer)],
              [t('signedBy'), honor.signedBy && pick(honor.signedBy)],
            ]}
          />
          <Block title={t('skillsUsed')}>
            <SkillPills slugs={honor.skills} />
          </Block>
        </>
      }
    />
  )
}
