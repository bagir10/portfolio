import { LayoutGrid, Volume2, VolumeX } from 'lucide-react'
import { sections } from '@/data/i18n'
import { profile } from '@/data/profile'
import type { Lang } from '@/data/types'
import { cn } from '@/lib/cn'
import { useI18n } from '@/lib/i18n'
import { langHref, setLang } from '@/lib/navigation'
import { useScrollState } from '@/lib/scroll'
import { toggleSound, useSoundEnabled } from '@/lib/sound'
import { PixelMark } from './PixelMark'

export function Header({ onOpenSections }: { onOpenSections: () => void }) {
  const { t, pick } = useI18n()
  const { active, pastName, pastHero } = useScrollState()

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-canvas/75 backdrop-blur-xl">
      <div className="sheet flex h-(--header) items-center gap-2 sm:gap-3">
        <a
          href="#overview"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={pick(profile.name)}
        >
          <PixelMark />
          <span
            className={cn(
              'truncate font-display text-[clamp(0.8125rem,3.75vw,1rem)] font-semibold tracking-[-0.025em] transition-colors duration-700 max-[349px]:hidden',
              pastName ? 'text-ink' : 'text-faint group-hover:text-ink',
            )}
          >
            {pick(profile.name)}
          </span>
        </a>

        <nav
          aria-label={t('mainNav')}
          inert={pastHero}
          className={cn(
            'absolute left-1/2 hidden -translate-x-1/2 transition-[opacity,translate] duration-500 xl:block',
            pastHero && '-translate-y-3 opacity-0',
          )}
        >
          <ul className="flex items-center gap-1">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'relative block px-2.5 py-2 text-[0.9375rem] transition-colors min-[84rem]:px-3',
                    'after:absolute after:inset-x-2.5 min-[84rem]:after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-500 after:ease-studio',
                    active === id ? 'text-ink after:scale-x-100' : 'text-muted after:scale-x-0 hover:text-ink',
                  )}
                >
                  {pick(label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-2">
          <SoundToggle />
          <LanguageSwitch />
          <button
            type="button"
            onClick={onOpenSections}
            aria-haspopup="dialog"
            aria-label={t('allSections')}
            title={t('allSections')}
            inert={pastHero}
            className={cn(
              'grid h-10 w-9 place-items-center rounded-lg text-muted transition hover:bg-raised hover:text-ink sm:w-10 xl:hidden',
              pastHero && 'hidden',
            )}
          >
            <LayoutGrid className="size-[1.125rem]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}

function SoundToggle() {
  const { t } = useI18n()
  const enabled = useSoundEnabled()
  const Icon = enabled ? Volume2 : VolumeX
  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={enabled}
      aria-label={t('sound')}
      title={t('sound')}
      data-silent
      className={cn(
        'grid h-10 w-9 place-items-center rounded-lg transition hover:bg-raised sm:w-10',
        enabled ? 'text-accent' : 'text-muted hover:text-ink',
      )}
    >
      <Icon className="size-[1.125rem]" aria-hidden="true" />
    </button>
  )
}

const languages: { code: Lang; short: string; label: 'switchToEnglish' | 'switchToAzerbaijani' }[] = [
  { code: 'en', short: 'EN', label: 'switchToEnglish' },
  { code: 'az', short: 'AZ', label: 'switchToAzerbaijani' },
]

function LanguageSwitch() {
  const { lang, t } = useI18n()
  return (
    <div role="group" aria-label={t('language')} className="flex items-center">
      {languages.map(({ code, short, label }) => (
        <a
          key={code}
          href={langHref(code)}
          hrefLang={code}
          aria-current={lang === code ? 'true' : undefined}
          title={t(label)}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            setLang(code)
          }}
          className={cn(
            'grid h-10 w-8 place-items-center rounded-lg font-mono text-[0.8125rem] font-medium transition-colors sm:w-9',
            lang === code ? 'text-accent' : 'text-faint hover:text-ink',
          )}
        >
          <span>
            {short}
            <span className="sr-only">, {t(label)}</span>
          </span>
        </a>
      ))}
    </div>
  )
}
