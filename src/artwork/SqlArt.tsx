import { ArtCanvas, DotLine } from './Canvas'

/** Exercises solved in the repository, as listed in its README. */
const mandatory = ['3.11', '3.15', '3.24', '3.25']
const additional = ['3.26', '3.27', '3.28', '3.31', '3.32', '3.33', '3.34', '3.35']

const keywords: [string, number][] = [
  ['SELECT', 128],
  ['FROM', 86],
  ['WHERE', 152],
  ['GROUP BY', 74],
  ['HAVING', 108],
]

/** A query on the left, the solved exercises on the right. */
export function SqlArt() {
  return (
    <ArtCanvas glow={[470, 130, 190]}>
      <g fontFamily="var(--font-mono)" fontSize="19" fontWeight="700">
        {keywords.map(([word, width], index) => {
          const y = 104 + index * 50
          return (
            <g key={word}>
              <text x="36" y={y} fill={index === 0 ? '#3b82f6' : '#f6f4f0'}>
                {word}
              </text>
              <DotLine x={44 + word.length * 11.6} y={y - 6} width={width} color="#4b4b52" size={2} />
            </g>
          )
        })}
      </g>
      <g fontFamily="var(--font-mono)" fontSize="15" textAnchor="middle">
        {[...mandatory, ...additional].map((exercise, index) => {
          const x = 372 + (index % 4) * 62
          const y = 88 + Math.floor(index / 4) * 78
          const main = index < mandatory.length
          return (
            <g key={exercise}>
              <rect
                x={x}
                y={y}
                width="54"
                height="66"
                rx="10"
                fill={main ? '#3b82f6' : '#121214'}
                stroke={main ? '#3b82f6' : '#3f3f45'}
              />
              <text x={x + 27} y={y + 38} fill={main ? '#050506' : '#f6f4f0'} fontWeight={main ? 700 : 500}>
                {exercise}
              </text>
            </g>
          )
        })}
      </g>
    </ArtCanvas>
  )
}
