import type { ComponentProps, MouseEvent } from 'react'
import type { ViewPath } from '@/data/types'
import { openView, viewHref } from '@/lib/navigation'

/**
 * A real link to a detail window. A plain click opens it in place; opening it in a new
 * tab, copying the address, or sharing it works like any other link.
 */
export function ViewLink({ view, onClick, ...rest }: Omit<ComponentProps<'a'>, 'href'> & { view: ViewPath }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    openView(view)
  }
  return <a {...rest} href={viewHref(view)} onClick={handleClick} />
}
