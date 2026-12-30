import { cn } from '@/lib/cn'

/** Lowercase "b" on a 3 x 3 grid. The order is the path the blue step follows. */
const DOTS: { lit: boolean; order: number }[] = [
  { lit: true, order: 0 },
  { lit: false, order: 8 },
  { lit: false, order: 7 },
  { lit: true, order: 1 },
  { lit: true, order: 6 },
  { lit: true, order: 5 },
  { lit: true, order: 2 },
  { lit: true, order: 3 },
  { lit: true, order: 4 },
]

export function PixelMark({ className }: { className?: string }) {
  return (
    <span className={cn('pixel-mark shrink-0', className)} aria-hidden="true">
      {DOTS.map((dot) => (
        <i
          key={dot.order}
          style={
            {
              '--n': dot.order,
              '--dot': dot.order === 7 ? 'var(--accent)' : dot.lit ? 'var(--color-ink)' : 'var(--color-line-strong)',
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  )
}
