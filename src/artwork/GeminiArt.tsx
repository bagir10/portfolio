import { ArtCanvas, DotLine } from './Canvas'

/** Widths of the text lines on the source page. */
const page = [118, 132, 96, 128, 134, 74, 124, 130, 108, 133, 88, 127, 120, 60]

/** The four headings the tool asks Gemini for, shortened from its prompt. */
const headings: { text: string; top: number; lines: number[] }[] = [
  { text: 'Belgenin kısa amacı', top: 82, lines: [170] },
  { text: 'Ana maddeler', top: 146, lines: [182, 150] },
  { text: 'Önemli sonuçlar', top: 227, lines: [176, 122] },
  { text: 'Dikkat edilmesi gerekenler', top: 308, lines: [160] },
]

/** A PDF page on the left becomes a short, structured summary on the right. */
export function GeminiArt() {
  return (
    <ArtCanvas glow={[312, 200, 170]}>
      <g>
        <path
          d="M34 44h138l32 32v280a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10V54a10 10 0 0 1 10-10z"
          fill="#121214"
          stroke="#3f3f45"
        />
        <path d="M172 44v22a10 10 0 0 0 10 10h22" fill="none" stroke="#3f3f45" />
        <text x="44" y="78" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700" fill="#3b82f6">
          PDF
        </text>
        {page.map((width, index) => (
          <DotLine
            key={index}
            x={46}
            y={104 + index * 18}
            width={width}
            color={index === 4 || index === 9 ? '#3b82f6' : '#4b4b52'}
          />
        ))}
      </g>

      <g fontFamily="var(--font-mono)" fontSize="13" textAnchor="middle">
        <path
          className="flow"
          d="M206 160H254M312 180V226M370 246H414"
          stroke="#3b82f6"
          strokeWidth="1.6"
          fill="none"
        />
        <rect x="254" y="140" width="116" height="40" rx="10" fill="#121214" stroke="#3f3f45" />
        <text x="312" y="165" fill="#f6f4f0">
          pypdf
        </text>
        <rect x="254" y="226" width="116" height="40" rx="10" fill="#3b82f6" />
        <text x="312" y="251" fill="#050506" fontWeight="700">
          Gemini API
        </text>
      </g>

      <rect x="414" y="44" width="206" height="322" rx="10" fill="#161619" stroke="#3f3f45" />
      <g fontFamily="var(--font-sans)" fontSize="13.5" fontWeight="600">
        {headings.map(({ text, top, lines }) => (
          <g key={text}>
            <text x="430" y={top - 4} fill="#f6f4f0">
              {text}
            </text>
            {lines.map((width, index) => (
              <DotLine key={index} x={432} y={top + 16 + index * 17} width={width * 0.92} color="#66656a" />
            ))}
          </g>
        ))}
      </g>
    </ArtCanvas>
  )
}
