import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/lib/media'

/**
 * Page background: a faint dot grid (CSS) on which short signals (canvas) run along the
 * lines and turn at right angles or 45 degrees, the way copper is routed on a circuit board.
 */
interface Trace {
  points: [number, number][]
  /** Distance from the start to every point. */
  lengths: number[]
  total: number
  start: number
  speed: number
  accent: boolean
  /** Area the trace can ever touch, so only that part of the canvas is cleared. */
  box: [x: number, y: number, width: number, height: number]
}

/** Same step as the dot grid in .ambient; the dots sit in the middle of each cell. */
const PITCH = 46
const TAIL = 190
const DIRECTIONS: [number, number][] = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
]

function route(columns: number, rows: number, now: number): Trace {
  let column = Math.floor(Math.random() * columns)
  let row = Math.floor(Math.random() * rows)
  let direction = Math.floor(Math.random() * 4) * 2
  const place = (): [number, number] => [(column + 0.5) * PITCH, (row + 0.5) * PITCH]
  const points = [place()]
  const lengths = [0]
  let total = 0
  const legs = 3 + Math.floor(Math.random() * 4)
  for (let leg = 0; leg < legs; leg++) {
    const [dx, dy] = DIRECTIONS[direction]
    const steps = direction % 2 === 1 ? 1 + Math.floor(Math.random() * 2) : 2 + Math.floor(Math.random() * 5)
    column += dx * steps
    row += dy * steps
    points.push(place())
    total += Math.hypot(dx, dy) * steps * PITCH
    lengths.push(total)
    direction = (direction + (Math.random() < 0.5 ? 1 : 7)) % 8
  }
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const left = Math.min(...xs) - 8
  const top = Math.min(...ys) - 8
  return {
    points,
    lengths,
    total,
    start: now + Math.random() * 1800,
    speed: 0.11 + Math.random() * 0.07,
    accent: Math.random() < 0.34,
    box: [left, top, Math.max(...xs) - left + 8, Math.max(...ys) - top + 8],
  }
}

export function AmbientField() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || reduced) return

    let columns = 0
    let rows = 0
    let interval = 32
    let traces: Trace[] = []
    let frame = 0
    let last = 0

    const resize = () => {
      const { innerWidth: width, innerHeight: height } = window
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.lineWidth = 1
      context.lineJoin = 'round'
      columns = Math.ceil(width / PITCH)
      rows = Math.ceil(height / PITCH)
      interval = width < 768 ? 48 : 32
      const now = performance.now()
      traces = Array.from({ length: width < 768 ? 3 : 6 }, () => route(columns, rows, now))
    }

    /** Draws the part of a trace between two distances from its start. */
    const segment = (trace: Trace, from: number, to: number) => {
      context.beginPath()
      let started = false
      for (let i = 1; i < trace.points.length; i++) {
        const a = trace.lengths[i - 1]
        const b = trace.lengths[i]
        if (b < from || a > to) continue
        const [x0, y0] = trace.points[i - 1]
        const [x1, y1] = trace.points[i]
        const enter = Math.max(0, (from - a) / (b - a))
        const leave = Math.min(1, (to - a) / (b - a))
        if (!started) context.moveTo(x0 + (x1 - x0) * enter, y0 + (y1 - y0) * enter)
        started = true
        context.lineTo(x0 + (x1 - x0) * leave, y0 + (y1 - y0) * leave)
      }
      context.stroke()
    }

    const draw = (trace: Trace, now: number) => {
      const head = (now - trace.start) * trace.speed
      if (head < 0) return
      const color = trace.accent ? '59, 130, 246' : '246, 244, 240'
      const strength = trace.accent ? 0.5 : 0.2
      for (let part = 0; part < 5; part++) {
        const to = Math.min(trace.total, head - (TAIL / 5) * part)
        const from = Math.max(0, head - (TAIL / 5) * (part + 1))
        if (to <= from) continue
        context.strokeStyle = `rgba(${color}, ${strength * (1 - part / 5)})`
        segment(trace, from, to)
      }
      // A small ring marks the end of the line, like a contact on a board.
      if (head > trace.total) {
        const [x, y] = trace.points[trace.points.length - 1]
        const fade = Math.max(0, 1 - (head - trace.total) / TAIL)
        context.strokeStyle = `rgba(${color}, ${strength * fade})`
        context.beginPath()
        context.arc(x, y, 3.5, 0, Math.PI * 2)
        context.stroke()
      }
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (now - last < interval) return
      last = now
      traces.forEach((trace) => context.clearRect(...trace.box))
      traces = traces.map((trace) =>
        (now - trace.start) * trace.speed > trace.total + TAIL ? route(columns, rows, now) : trace,
      )
      traces.forEach((trace) => draw(trace, now))
    }

    const wake = () => {
      cancelAnimationFrame(frame)
      if (!document.hidden) frame = requestAnimationFrame(loop)
    }

    // The background waits its turn: the page itself comes first.
    const timer = window.setTimeout(() => {
      resize()
      wake()
      window.addEventListener('resize', resize)
      document.addEventListener('visibilitychange', wake)
    }, 2000)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden="true" className="ambient pointer-events-none fixed inset-0 -z-10 size-full" />
}
