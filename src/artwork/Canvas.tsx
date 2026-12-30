import { useId, type ReactNode } from 'react'

/** Shared frame of the drawn covers: 640 x 400, dark, with a faint dot grid. */
export function ArtCanvas({ children, glow }: { children: ReactNode; glow?: [x: number, y: number, r: number] }) {
  const id = useId()
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="block size-full bg-surface"
    >
      <defs>
        <pattern id={`${id}-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="0.7" fill="#26262a" />
        </pattern>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${id}-grid)`} />
      {glow && <circle cx={glow[0]} cy={glow[1]} r={glow[2]} fill={`url(#${id}-glow)`} />}
      {children}
    </svg>
  )
}

/** A line of text drawn as dots, for places where the words themselves do not matter. */
export function DotLine({
  x,
  y,
  width,
  color = '#3f3f45',
  size = 1.7,
}: {
  x: number
  y: number
  width: number
  color?: string
  size?: number
}) {
  return (
    <line
      x1={x}
      y1={y}
      x2={x + width}
      y2={y}
      stroke={color}
      strokeWidth={size * 2}
      strokeLinecap="round"
      strokeDasharray={`0 ${size * 3.3}`}
    />
  )
}
