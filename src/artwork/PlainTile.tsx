import type { ReactNode } from 'react'

/** Fallback cover for anything without a picture: initials or an icon over a halftone fade. */
export function PlainTile({ children }: { children: ReactNode }) {
  return (
    <div className="relative grid size-full place-items-center overflow-hidden bg-surface" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle,#3b82f6_1.7px,transparent_2.1px)] bg-[length:12px_12px] opacity-60 [mask-image:radial-gradient(closest-side,transparent_38%,#000_52%,transparent_96%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(59_130_246/0.16),transparent)]" />
      <div className="relative font-display text-6xl font-bold tracking-[-0.05em] text-ink">{children}</div>
    </div>
  )
}
