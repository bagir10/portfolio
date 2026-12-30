import { HonorEmblem } from '@/artwork/HonorEmblem'
import { PlainTile } from '@/artwork/PlainTile'
import { IssuerBadge } from '@/components/IssuerBadge'
import { Section } from '@/components/Section'
import { SmartImage } from '@/components/SmartImage'
import { ViewLink } from '@/components/ViewLink'
import { honors } from '@/data/honors'
import { useI18n } from '@/lib/i18n'

export default function Honors() {
  const { t, pick } = useI18n()
  return (
    <Section id="honors" title={t('honorsTitle')}>
      <ul>
        {honors.map((honor) => {
          const view = `honors/${honor.slug}` as const
          return (
            <li key={honor.slug} className="border-t border-line py-10 last:border-b md:py-14">
              <article className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center md:gap-10 lg:gap-20">
                <div className="order-2 md:order-1">
                  <div className="flex items-start gap-3.5">
                    <IssuerBadge text={honor.badge} />
                    <div>
                      <p className="max-w-[34rem] leading-snug">{pick(honor.issuer)}</p>
                      <p className="data mt-1.5 text-muted">{pick(honor.period)}</p>
                    </div>
                  </div>
                  <h3 className="mt-6 max-w-[22ch] text-[clamp(1.5rem,1.1rem+1.5vw,2.375rem)] leading-[1.12] font-semibold tracking-[-0.03em] md:max-w-[24ch]">
                    {pick(honor.title)}
                  </h3>
                  <p className="mt-4 max-w-[38rem] leading-relaxed text-muted">{pick(honor.summary)}</p>
                  <ViewLink view={view} className="btn btn-small mt-7">
                    {t('viewDetails')}
                  </ViewLink>
                </div>
                <ViewLink view={view} tabIndex={-1} aria-hidden="true" className="certificate group order-1 md:order-2">
                  <SmartImage
                    image={honor.image}
                    thumb={honor.thumb}
                    ratio={honor.ratio}
                    alt=""
                    sizes="(min-width: 90rem) 540px, (min-width: 48rem) 40vw, 92vw"
                    className="certificate-image"
                    fallback={
                      <div className="aspect-[1.42]">
                        {honor.emblem ? (
                          <HonorEmblem top={honor.emblem.top} bottom={pick(honor.emblem.bottom)} />
                        ) : (
                          <PlainTile>{honor.badge}</PlainTile>
                        )}
                      </div>
                    }
                  />
                </ViewLink>
              </article>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
