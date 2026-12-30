import { ArtCanvas } from './Canvas'

const TEETH = 24

/** Two rings of dots; every second dot of the outer ring is larger, like the teeth of a gear. */
const gear = Array.from({ length: TEETH * 2 }, (_, index) => {
  const angle = (index / (TEETH * 2)) * Math.PI * 2
  const tooth = index % 2 === 0
  const radius = tooth ? 126 : 118
  return { x: 320 + Math.cos(angle) * radius, y: 172 + Math.sin(angle) * radius, size: tooth ? 5 : 2.2 }
})

/**
 * Emblem for an honor without a picture: a robot gripper inside a gear of dots.
 * Used by the WRC 2025 entry until a photo or certificate is added in honors.ts.
 */
export function HonorEmblem({ top, bottom }: { top: string; bottom: string }) {
  return (
    <ArtCanvas glow={[320, 172, 220]}>
      <g>
        {gear.map(({ x, y, size }, index) => (
          <circle key={index} cx={x} cy={y} r={size} fill={index % 12 === 0 ? '#3b82f6' : '#5b5b63'} />
        ))}
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* wrist */}
        <path d="M320 250V212" stroke="#f6f4f0" strokeWidth="9" />
        <path d="M290 252H350" stroke="#f6f4f0" strokeWidth="9" />
        <rect x="288" y="184" width="64" height="26" rx="8" fill="#161619" stroke="#f6f4f0" strokeWidth="5" />
        {/* fingers */}
        <path d="M298 182L268 148L280 106" stroke="#f6f4f0" strokeWidth="9" />
        <path d="M342 182L372 148L360 106" stroke="#f6f4f0" strokeWidth="9" />
        <path d="M280 106L296 100" stroke="#f6f4f0" strokeWidth="9" />
        <path d="M360 106L344 100" stroke="#f6f4f0" strokeWidth="9" />
      </g>
      <g fill="#161619" stroke="#f6f4f0" strokeWidth="4">
        <circle cx="268" cy="148" r="8" />
        <circle cx="372" cy="148" r="8" />
      </g>
      <circle cx="320" cy="122" r="19" fill="#3b82f6" />
      <circle cx="320" cy="197" r="4.5" fill="#3b82f6" />
      <text
        x="320"
        y="346"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="29"
        fontWeight="700"
        letterSpacing="-0.6"
        fill="#f6f4f0"
      >
        {top}
      </text>
      <text x="320" y="374" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="16" fill="#3b82f6">
        {bottom}
      </text>
    </ArtCanvas>
  )
}
