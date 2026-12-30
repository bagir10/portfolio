import { useState, type ReactNode } from 'react'
import type { Pictured } from '@/data/types'
import { asset } from '@/lib/asset'

interface SmartImageProps extends Pictured {
  alt: string
  /** Shown when there is no picture, or when it cannot be loaded. */
  fallback: ReactNode
  /** The `sizes` attribute; matters only when a thumb exists. */
  sizes?: string
  className?: string
  eager?: boolean
}

/** A picture that never shows the broken-image symbol. */
export function SmartImage({ image, thumb, ratio, alt, fallback, sizes, className, eager }: SmartImageProps) {
  const [failed, setFailed] = useState<string>()
  if (!image || failed === image) return fallback
  return (
    <img
      src={asset(thumb ?? image)}
      srcSet={thumb ? `${asset(thumb)} 800w, ${asset(image)} 1600w` : undefined}
      sizes={thumb ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={className}
      // Holds the place until the file arrives; after that its own proportions win.
      style={{ aspectRatio: `auto ${ratio ?? 1.414}` }}
      onError={() => setFailed(image)}
    />
  )
}
