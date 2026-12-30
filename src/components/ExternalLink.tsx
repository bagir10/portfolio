import type { ComponentProps } from 'react'
import { useI18n } from '@/lib/i18n'

/** Link to another site: opens in a new tab and says so to screen readers. */
export function ExternalLink({ children, ...rest }: ComponentProps<'a'>) {
  const { t } = useI18n()
  return (
    <a {...rest} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> ({t('opensInNewTab')})</span>
    </a>
  )
}
