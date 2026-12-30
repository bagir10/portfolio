import type { PointerEvent } from 'react'
import type { ContributionDay } from '@/data/github'
import { activityLevels, toWeeks } from '@/lib/github'

const CELL = 10

interface ContributionDotsProps {
  days: ContributionDay[]
  /** Text equivalent of the whole picture. */
  label: string
  /** Date with a ring around it. */
  selected?: string
  onSelect?: (day: ContributionDay | undefined) => void
  className?: string
}

/** Twelve months as dots: one column per week, Sunday on top. */
export function ContributionDots({ days, label, selected, onSelect, className }: ContributionDotsProps) {
  const weeks = toWeeks(days)

  // One path per shade: zero-length strokes with round ends are drawn as dots.
  const paths = activityLevels.map(() => '')
  let ring: { x: number; y: number; radius: number } | undefined
  weeks.forEach((week, column) =>
    week.forEach((day, row) => {
      if (!day) return
      const x = column * CELL + CELL / 2
      const y = row * CELL + CELL / 2
      paths[day.level] += `M${x} ${y}h0`
      if (day.date === selected) ring = { x, y, radius: activityLevels[day.level].radius }
    }),
  )

  const pointAt = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const column = Math.floor(((event.clientX - box.left) / box.width) * weeks.length)
    const row = Math.floor(((event.clientY - box.top) / box.height) * 7)
    onSelect?.(weeks[column]?.[row])
  }

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${weeks.length * CELL} ${7 * CELL}`}
      className={className}
      onPointerMove={onSelect && pointAt}
      onPointerDown={onSelect && pointAt}
      onPointerLeave={onSelect && ((event) => event.pointerType === 'mouse' && onSelect(undefined))}
    >
      {paths.map((path, level) => (
        <path
          key={level}
          d={path}
          fill="none"
          stroke={activityLevels[level].fill}
          strokeWidth={activityLevels[level].radius * 2}
          strokeLinecap="round"
        />
      ))}
      {ring && <circle cx={ring.x} cy={ring.y} r={ring.radius + 0.2} fill="none" stroke="#f6f4f0" strokeWidth="1" />}
    </svg>
  )
}
