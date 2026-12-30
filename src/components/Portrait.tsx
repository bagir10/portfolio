import { useMotionValue, useSpring, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/cn'
import { useI18n } from '@/lib/i18n'
import { useMediaQuery } from '@/lib/media'

type Source = 'cutout' | 'photo' | 'none'

/**
 * Hero portrait in layers, back to front: blue light, a halftone print of that light
 * that follows the outline of the person, and the photo without its background.
 * On a computer the two front layers drift slightly against each other with the pointer.
 */
export function Portrait() {
  const { pick } = useI18n()
  const [source, setSource] = useState<Source>('cutout')
  const follow = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 60, damping: 18 })
  const y = useSpring(pointerY, { stiffness: 60, damping: 18 })
  const auraX = useTransform(x, (value) => value * -13)
  const auraY = useTransform(y, (value) => value * -9)
  const photoX = useTransform(x, (value) => value * 7)
  const photoY = useTransform(y, (value) => value * 4)

  useEffect(() => {
    if (!follow) return
    const move = (event: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [follow, pointerX, pointerY])

  if (source === 'none') return <Monogram />

  return (
    <div className="portrait">
      <div className="portrait-glow" aria-hidden="true" />
      {source === 'cutout' && (
        <m.div className="absolute inset-0" style={{ x: auraX, y: auraY }}>
          <img
            src={asset(profile.portrait.aura)}
            alt=""
            width={1880}
            height={1620}
            className="portrait-aura enter-aura"
          />
        </m.div>
      )}
      <m.div className="absolute inset-0" style={{ x: photoX, y: photoY }}>
        <img
          src={asset(profile.portrait[source])}
          alt={pick(profile.portrait.alt)}
          width={1360}
          height={1100}
          fetchPriority="high"
          draggable={false}
          onError={() => setSource(source === 'cutout' ? 'photo' : 'none')}
          className={cn('portrait-photo enter-portrait', source === 'photo' && 'portrait-photo-soft')}
        />
      </m.div>
    </div>
  )
}

/** Drawn when no photo is available at all. */
function Monogram() {
  const { pick } = useI18n()
  return (
    <div className="portrait" role="img" aria-label={pick(profile.name)}>
      <div className="portrait-glow" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,#3b82f6_2px,transparent_2.4px)] bg-[length:14px_14px] opacity-70 [mask-image:radial-gradient(closest-side,transparent_44%,#000_56%,transparent_96%)]" />
      <p
        className="absolute inset-0 grid place-items-center font-display text-[22cqw] font-bold tracking-[-0.07em] text-ink/90 md:text-[13cqw]"
        aria-hidden="true"
      >
        {profile.monogram}
      </p>
    </div>
  )
}
