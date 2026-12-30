import { Maximize2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Pictured } from '@/data/types'
import { asset } from '@/lib/asset'
import { useI18n } from '@/lib/i18n'
import { ExternalLink } from '../ExternalLink'
import { SmartImage } from '../SmartImage'

/** Large picture in a detail window, with a link to the file at full size. */
export function CertificateImage({
  image,
  thumb,
  ratio,
  alt,
  fallback,
}: Pictured & { alt: string; fallback: ReactNode }) {
  const { t } = useI18n()
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-line bg-panel">
        <SmartImage
          image={image}
          thumb={thumb}
          ratio={ratio}
          alt={alt}
          eager
          sizes="(min-width: 64rem) 640px, 94vw"
          className="block w-full"
          fallback={<div className="aspect-[1.42]">{fallback}</div>}
        />
      </div>
      {image && (
        <figcaption className="mt-3 text-right text-[0.9375rem]">
          <ExternalLink
            href={asset(image)}
            className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
          >
            <Maximize2 className="size-4" aria-hidden="true" />
            {t('openImage')}
          </ExternalLink>
        </figcaption>
      )}
    </figure>
  )
}
