/** One isometric cube, drawn on a 60 x 66 box. */
function Cube({ x, y, lifted, order, count }: { x: number; y: number; lifted: boolean; order: number; count: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="cube-in" style={{ '--n': order } as React.CSSProperties}>
        <g className="cube" data-lift={lifted}>
          <path d="M30 1L59 17.5L30 34L1 17.5Z" fill={lifted ? '#93c5fd' : '#60a5fa'} />
          <path d="M1 17.5L30 34V66L1 49.5Z" fill="#2563eb" />
          <path d="M59 17.5L30 34V66L59 49.5Z" fill="#1d4ed8" />
          <g fill="none" stroke="#050506" strokeWidth="1" strokeLinejoin="round">
            <path d="M30 1L59 17.5L30 34L1 17.5Z" />
            <path d="M30 34V66M1 17.5V49.5L30 66L59 49.5V17.5" />
          </g>
          <text
            x="30"
            y="21.6"
            textAnchor="middle"
            transform="translate(30 17.5) scale(1 0.62) translate(-30 -17.5)"
            fontFamily="var(--font-mono)"
            fontSize="17"
            fontWeight="800"
            fill="#050506"
          >
            {order + 1}
          </text>
        </g>
      </g>
      <title>{`${order + 1} / ${count}`}</title>
    </g>
  )
}

/** Steps of a finished program: one cube per course, climbing to the right. */
export function CubeProgress({ count, lifted, label }: { count: number; lifted?: number; label: string }) {
  const stepX = 66
  const stepY = 9
  const width = stepX * (count - 1) + 62
  const height = stepY * (count - 1) + 80
  return (
    <svg role="img" aria-label={label} viewBox={`0 0 ${width} ${height}`} className="h-auto w-full max-w-[22rem]">
      {Array.from({ length: count }, (_, index) => (
        <Cube
          key={index}
          x={1 + index * stepX}
          y={12 + (count - 1 - index) * stepY}
          order={index}
          count={count}
          lifted={lifted === index}
        />
      ))}
    </svg>
  )
}
