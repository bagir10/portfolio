import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/lib/media'

interface Dot {
  x: number
  y: number
  radius: number
}

interface Ripple {
  x: number
  y: number
  start: number
  strength: number
}

const RIPPLE_SPEED = 430 // px per second
const RIPPLE_LIFE = 1.5 // seconds
const TONES = 10

/**
 * The name in halftone dots, every line stretched to the full width. The pointer lights the
 * dots around it, and a movement or a tap sends a ring outwards through the letters.
 */
export function HalftoneWordmark({ lines, label }: { lines: string[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let disposed = false
    let fontReady = false
    let builtWidth = 0
    let dots: Dot[] = []
    let ripples: Ripple[] = []
    let pointer: { x: number; y: number } | null = null
    let heat = 0
    let frame = 0
    let ratio = 1
    let pitch = 7
    let lastRipple = { x: 0, y: 0, time: 0 }

    const paint = (now: number) => {
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      ripples = ripples.filter((ripple) => (now - ripple.start) / 1000 < RIPPLE_LIFE)
      heat += ((pointer ? 1 : 0) - heat) * 0.12
      const reach = pitch * 13

      // Dots are sorted into a few tones, so each frame needs only a handful of fills.
      const tones: Path2D[] = Array.from({ length: TONES + 1 }, () => new Path2D())
      for (const dot of dots) {
        let glow = 0
        if (pointer && heat > 0.01) {
          const near = 1 - Math.hypot(dot.x - pointer.x, dot.y - pointer.y) / reach
          if (near > 0) glow = near * near * heat
        }
        for (const ripple of ripples) {
          const age = (now - ripple.start) / 1000
          const edge = Math.abs(Math.hypot(dot.x - ripple.x, dot.y - ripple.y) - age * RIPPLE_SPEED) / (pitch * 5)
          if (edge < 1) glow = Math.max(glow, (1 - edge) * (1 - age / RIPPLE_LIFE) * ripple.strength)
        }
        glow = Math.min(glow, 1)
        const radius = Math.min(dot.radius * (1 + glow * 0.55), pitch * 0.62)
        const path = tones[Math.round(glow * TONES)]
        path.moveTo(dot.x + radius, dot.y)
        path.arc(dot.x, dot.y, radius, 0, Math.PI * 2)
      }
      tones.forEach((path, index) => {
        const amount = index / TONES
        const mix = (from: number, to: number) => Math.round(from + (to - from) * amount)
        context.fillStyle = `rgb(${mix(63, 59)} ${mix(63, 130)} ${mix(69, 246)})`
        context.fill(path)
      })
    }

    const loop = (now: number) => {
      paint(now)
      frame = pointer || ripples.length > 0 || heat > 0.02 ? requestAnimationFrame(loop) : 0
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(loop)
    }

    /** Prints the letters into a hidden bitmap and reads how much ink falls on each dot. */
    const build = () => {
      const width = canvas.clientWidth
      if (!width || !fontReady) return
      builtWidth = width
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      pitch = width < 520 ? 3.6 : width < 900 ? 5 : 7

      const font = (size: number) => `800 ${size}px Geologica, sans-serif`
      context.setTransform(1, 0, 0, 1, 0, 0)
      const fitted = lines.map((text) => {
        context.font = font(100)
        context.letterSpacing = '-3px'
        const box = context.measureText(text)
        const inkWidth = box.actualBoundingBoxLeft + box.actualBoundingBoxRight
        const size = (100 * (width - pitch)) / inkWidth
        return {
          text,
          size,
          left: (box.actualBoundingBoxLeft * size) / 100,
          cap: (box.actualBoundingBoxAscent * size) / 100,
        }
      })
      const gap = width * 0.026
      const height = Math.ceil(fitted.reduce((sum, line) => sum + line.cap, 0) + gap * (lines.length - 1) + pitch * 2)

      canvas.style.height = `${height}px`
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)

      const print = document.createElement('canvas')
      print.width = Math.ceil(width)
      print.height = height
      const ink = print.getContext('2d', { willReadFrequently: true })
      if (!ink) return
      let baseline = pitch
      for (const line of fitted) {
        baseline += line.cap
        ink.font = font(line.size)
        ink.letterSpacing = `${-0.03 * line.size}px`
        ink.fillText(line.text, line.left + pitch / 2, baseline)
        baseline += gap
      }
      const { data } = ink.getImageData(0, 0, print.width, print.height)

      dots = []
      const half = Math.max(1, Math.floor(pitch / 2))
      for (let y = pitch / 2; y < height; y += pitch) {
        for (let x = pitch / 2; x < width; x += pitch) {
          let sum = 0
          let count = 0
          for (let dy = -half; dy <= half; dy++) {
            for (let dx = -half; dx <= half; dx++) {
              const px = Math.round(x + dx)
              const py = Math.round(y + dy)
              if (px < 0 || py < 0 || px >= print.width || py >= print.height) continue
              sum += data[(py * print.width + px) * 4 + 3]
              count++
            }
          }
          const coverage = count ? sum / count / 255 : 0
          if (coverage < 0.12) continue
          // Lighter at the top of the drawing, heavier at the bottom: the halftone fade.
          const fade = 0.62 + 0.38 * (y / height)
          dots.push({ x, y, radius: pitch * 0.47 * Math.sqrt(coverage) * fade })
        }
      }
      paint(performance.now())
    }

    const locate = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      return { x: event.clientX - box.left, y: event.clientY - box.top }
    }
    const send = (x: number, y: number, strength: number) => {
      const start = performance.now()
      lastRipple = { x, y, time: start }
      ripples = [...ripples.slice(-5), { x, y, start, strength }]
      wake()
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointer = locate(event)
      const moved = Math.hypot(pointer.x - lastRipple.x, pointer.y - lastRipple.y)
      if (moved > pitch * 16 && performance.now() - lastRipple.time > 320) send(pointer.x, pointer.y, 0.34)
      wake()
    }
    const onLeave = () => {
      pointer = null
      wake()
    }
    const onDown = (event: PointerEvent) => {
      const { x, y } = locate(event)
      send(x, y, 1)
    }

    // The letters can be measured only once the font has arrived.
    void document.fonts.load('800 100px Geologica', lines.join('')).then(() => {
      fontReady = true
      if (!disposed) build()
    })
    const observer = new ResizeObserver(() => {
      if (canvas.clientWidth !== builtWidth) build()
    })
    observer.observe(canvas)
    if (!reduced) {
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerleave', onLeave)
      canvas.addEventListener('pointerdown', onDown)
    }
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('pointerdown', onDown)
    }
  }, [lines, reduced])

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      className="mt-12 block w-full touch-pan-y md:mt-16"
      style={{ height: '29vw' }}
    />
  )
}
