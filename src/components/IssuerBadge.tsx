import { cn } from '@/lib/cn'

/** Square tile with the issuer's initials. */
export function IssuerBadge({ text, className }: { text: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-10 shrink-0 place-items-center rounded-[10px] border border-line-strong bg-panel font-display text-[0.9375rem] font-bold tracking-[-0.03em] text-ink',
        className,
      )}
    >
      {text}
    </span>
  )
}
