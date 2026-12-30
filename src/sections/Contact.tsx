import { Check, Copy, GitBranch, Mail, Phone, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ExternalLink } from '@/components/ExternalLink'
import { HalftoneWordmark } from '@/components/HalftoneWordmark'
import { Section } from '@/components/Section'
import { profile } from '@/data/profile'
import { useI18n } from '@/lib/i18n'

const { contact } = profile
const [mailbox, domain] = contact.email.split('@')

export default function Contact() {
  const { t, pick } = useI18n()
  return (
    <>
      <Section id="contact" title={t('contactTitle')}>
        <a
          href={contact.mailto}
          className="email-headline group font-display font-semibold text-ink"
          aria-label={contact.email}
        >
          <span>{mailbox}</span>
          <wbr />
          <span>@{domain}</span>
        </a>

        <div className="mt-11 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
          <a href={contact.mailto} className="btn btn-primary col-span-2">
            <Mail className="size-[1.125rem]" aria-hidden="true" />
            {t('writeEmail')}
          </a>
          <CopyEmail />
          <a href={contact.phoneHref} className="btn col-span-2" aria-label={`${t('call')}: ${contact.phone}`}>
            <Phone className="size-[1.125rem] text-muted" aria-hidden="true" />
            <span className="tabular-nums">{contact.phone}</span>
          </a>
          <ExternalLink href={contact.linkedin} className="btn">
            <UserRound className="size-[1.125rem] text-muted" aria-hidden="true" />
            LinkedIn
          </ExternalLink>
          <ExternalLink href={contact.github} className="btn">
            <GitBranch className="size-[1.125rem] text-muted" aria-hidden="true" />
            GitHub
          </ExternalLink>
        </div>

        <p className="mt-9 inline-flex items-center gap-3 text-muted">
          <span className="pulse-dot" aria-hidden="true" />
          {pick(profile.availability)}
        </p>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] grid items-center gap-6 rounded-[18px] border border-line bg-surface p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:gap-12">
          <h3 className="text-3xl leading-none font-semibold tracking-[-0.04em]">{t('cvTitle')}</h3>
          <p className="max-w-[38rem] text-lg leading-relaxed text-muted">{t('cvText')}</p>
          <a href={contact.cvMailto} className="btn">
            <Mail className="size-[1.125rem] text-accent" aria-hidden="true" />
            {t('cvButton')}
          </a>
        </div>
      </Section>
      <Footer />
    </>
  )
}

function CopyEmail() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
    } catch {
      // Clipboard refused (an old browser or no permission): open the mail app instead.
      window.location.href = contact.mailto
    }
  }

  return (
    <button type="button" onClick={copy} className="btn col-span-2 sm:min-w-[10.5rem]">
      {copied ? (
        <Check className="size-[1.125rem] text-accent" aria-hidden="true" />
      ) : (
        <Copy className="size-[1.125rem] text-muted" aria-hidden="true" />
      )}
      <span aria-live="polite">{t(copied ? 'copied' : 'copyEmail')}</span>
    </button>
  )
}

function Footer() {
  const { t, pick } = useI18n()
  return (
    <footer className="border-t border-line">
      <div className="sheet pt-10 pb-[calc(var(--dock)+20px)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label={t('footerNav')}>
            <ul className="flex flex-col gap-x-8 gap-y-3 text-[0.9375rem] text-muted sm:flex-row sm:flex-wrap">
              <li>
                <a href={contact.mailto} className="transition-colors hover:text-ink">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="tabular-nums transition-colors hover:text-ink">
                  {contact.phone}
                </a>
              </li>
              <li>
                <ExternalLink href={contact.linkedin} className="transition-colors hover:text-ink">
                  LinkedIn
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={contact.github} className="transition-colors hover:text-ink">
                  GitHub
                </ExternalLink>
              </li>
            </ul>
          </nav>
          <p className="text-[0.9375rem] text-faint">© 2026 {pick(profile.name)}</p>
        </div>
        <HalftoneWordmark lines={profile.wordmark} label={profile.name.en} />
      </div>
    </footer>
  )
}
