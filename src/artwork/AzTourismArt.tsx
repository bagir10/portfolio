import { ArtCanvas } from './Canvas'
import { mapDots, mapPoint } from './azerbaijan'

const PITCH = 7.2
const LEFT = 184
const TOP = 30

const at = (longitude: number, latitude: number): [number, number] => {
  const [column, row] = mapPoint(longitude, latitude)
  return [LEFT + column * PITCH, TOP + row * PITCH]
}

const shusha = at(46.7483, 39.7583)
const khankendi = at(46.7656, 39.8265)

const mapPath = mapDots.map(([column, row]) => `M${LEFT + column * PITCH} ${(TOP + row * PITCH).toFixed(1)}h0`).join('')

const services = [
  { name: 'Express', y: 148 },
  { name: 'Supabase', y: 206 },
  { name: 'Gemini API', y: 264 },
]

/** The country in dots with the two home cities, next to the path of one assistant request. */
export function AzTourismArt() {
  return (
    <ArtCanvas glow={[khankendi[0], khankendi[1], 170]}>
      <path d={mapPath} stroke="#5b5b63" strokeWidth="3.4" strokeLinecap="round" fill="none" />

      <g fill="none" stroke="#3b82f6">
        <circle className="ping" cx={khankendi[0]} cy={khankendi[1]} r="17" strokeWidth="1.4" />
        <circle
          className="ping"
          style={{ animationDelay: '1.1s' }}
          cx={shusha[0]}
          cy={shusha[1]}
          r="17"
          strokeWidth="1.4"
        />
        <path d={`M${khankendi[0]} ${khankendi[1]}l34 -40h92`} strokeWidth="1.2" />
        <path d={`M${shusha[0]} ${shusha[1]}l34 46h92`} strokeWidth="1.2" />
      </g>
      <circle cx={khankendi[0]} cy={khankendi[1]} r="4.2" fill="#3b82f6" />
      <circle cx={shusha[0]} cy={shusha[1]} r="4.2" fill="#3b82f6" />
      <g
        fontFamily="var(--font-sans)"
        fontSize="15"
        fontWeight="600"
        fill="#f6f4f0"
        stroke="#0d0d0f"
        strokeWidth="5"
        paintOrder="stroke"
      >
        <text x={khankendi[0] + 44} y={khankendi[1] - 47}>
          Khankendi
        </text>
        <text x={shusha[0] + 44} y={shusha[1] + 39}>
          Shusha
        </text>
      </g>

      <g fontFamily="var(--font-mono)" fontSize="13">
        <rect x="32" y="62" width="150" height="34" rx="9" fill="#3b82f6" />
        <text x="107" y="84" textAnchor="middle" fill="#050506" fontWeight="700">
          POST /v1/ai/ask
        </text>
        {services.map(({ name, y }) => (
          <g key={name}>
            <rect x="32" y={y - 17} width="126" height="34" rx="9" fill="#121214" stroke="#3f3f45" />
            <text x="95" y={y + 5} textAnchor="middle" fill="#f6f4f0">
              {name}
            </text>
          </g>
        ))}
        <path className="flow" d="M95 98V131M95 165V189M95 223V247" stroke="#3b82f6" strokeWidth="1.6" fill="none" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="12.5" fill="#878583">
        <text x="32" y="338">
          AZ / EN / RU
        </text>
        <text x="32" y="359">
          170+ places
        </text>
      </g>
    </ArtCanvas>
  )
}
