import { ArtCanvas } from './Canvas'

interface Table {
  name: string
  x: number
  y: number
  width: number
  rows: [column: string, type: string][]
  highlight?: string
}

const HEAD = 27
const ROW = 20

/** Real tables and columns from schema.sql of the project. */
const tables: Table[] = [
  {
    name: 'users',
    x: 24,
    y: 42,
    width: 158,
    rows: [
      ['id', 'PK'],
      ['username', 'UQ'],
      ['rating', 'int'],
    ],
  },
  {
    name: 'matches',
    x: 236,
    y: 32,
    width: 168,
    rows: [
      ['player1_id', 'FK'],
      ['player2_id', 'FK'],
      ['question_id', 'FK'],
      ['status', 'text'],
    ],
  },
  {
    name: 'questions',
    x: 458,
    y: 42,
    width: 158,
    rows: [
      ['id', 'PK'],
      ['difficulty', 'text'],
      ['test_cases', 'jsonb'],
    ],
  },
  {
    name: 'submissions',
    x: 236,
    y: 226,
    width: 168,
    rows: [
      ['match_id', 'FK'],
      ['user_id', 'FK'],
      ['code', 'text'],
      ['char_count', 'int'],
    ],
    highlight: 'char_count',
  },
  {
    name: 'leaderboard',
    x: 24,
    y: 236,
    width: 158,
    rows: [
      ['user_id', 'FK'],
      ['rank', 'int'],
      ['points', 'int'],
    ],
  },
]

/** Entity diagram of the database, with the trigger that fills in char_count. */
export function CodeClashArt() {
  return (
    <ArtCanvas glow={[400, 330, 190]}>
      <g fill="none" stroke="#3f3f45" strokeWidth="1.4">
        <path d="M182 79H210V69H236M210 79V89H236M458 79H430V109H404" />
        <path d="M320 139V226" />
        <path d="M103 129V236" />
        <path d="M182 99H214V283H236" />
      </g>
      <g fill="#878583">
        <circle cx="182" cy="79" r="3" />
        <circle cx="182" cy="99" r="3" />
        <circle cx="458" cy="79" r="3" />
        <circle cx="320" cy="139" r="3" />
        <circle cx="103" cy="129" r="3" />
      </g>

      {tables.map((table) => {
        const active = Boolean(table.highlight)
        const height = HEAD + table.rows.length * ROW + 7
        return (
          <g key={table.name} fontFamily="var(--font-mono)" fontSize="13">
            <rect
              x={table.x}
              y={table.y}
              width={table.width}
              height={height}
              rx="9"
              fill="#121214"
              stroke={active ? '#3b82f6' : '#3f3f45'}
              strokeWidth={active ? 1.6 : 1}
            />
            <path
              d={`M${table.x} ${table.y + HEAD}h${table.width}`}
              stroke={active ? '#3b82f6' : '#26262a'}
              strokeWidth="1"
            />
            <text x={table.x + 12} y={table.y + 18.5} fill="#f6f4f0" fontWeight="700">
              {table.name}
            </text>
            {table.rows.map(([column, type], index) => {
              const y = table.y + HEAD + ROW * (index + 1) - 3
              const lit = column === table.highlight
              return (
                <g key={column} fill={lit ? '#3b82f6' : '#aba9a6'} fontWeight={lit ? 700 : 400}>
                  <text x={table.x + 12} y={y}>
                    {column}
                  </text>
                  <text x={table.x + table.width - 12} y={y} textAnchor="end" fill={lit ? '#3b82f6' : '#66656a'}>
                    {type}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}

      <path className="flow" d="M444 327H405" stroke="#3b82f6" strokeWidth="1.6" fill="none" />
      <g fontFamily="var(--font-mono)" fontSize="12">
        <rect x="444" y="292" width="172" height="70" rx="9" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" />
        <text x="456" y="315" fill="#93c5fd">
          TRIGGER
        </text>
        <text x="456" y="333" fill="#f6f4f0">
          char_count :=
        </text>
        <text x="456" y="350" fill="#f6f4f0">
          LENGTH(NEW.code)
        </text>
      </g>
    </ArtCanvas>
  )
}
