import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { AmbientField } from '@/components/AmbientField'
import { Dock } from '@/components/Dock'
import { Header } from '@/components/Header'
import { SectionSheet } from '@/components/SectionSheet'
import { SectionsBelow } from '@/components/SectionsBelow'
import { refreshContributions } from '@/lib/github'
import { useDocumentHead } from '@/lib/head'
import { useI18n } from '@/lib/i18n'
import { followHash, useView } from '@/lib/navigation'
import { connectSounds, play } from '@/lib/sound'
import { Overview } from '@/sections/Overview'

const DetailWindow = lazy(() => import('@/components/detail/DetailWindow'))

const loadMotion = () => import('@/lib/motion-features').then((module) => module.default)

export default function App() {
  const { lang, t } = useI18n()
  const view = useView()
  const [sheetOpen, setSheetOpen] = useState(false)

  useDocumentHead(lang, view)
  useEffect(connectSounds, [])
  useEffect(followHash, [])
  useEffect(() => {
    // After the page has settled, so it never competes with the first paint.
    const timer = window.setTimeout(() => void refreshContributions(), 1500)
    return () => window.clearTimeout(timer)
  }, [])

  const openSheet = () => {
    play('open')
    setSheetOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotion} strict>
        <a
          href="#content"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-accent px-4 py-2.5 font-semibold text-canvas focus:translate-y-0"
        >
          {t('skipToContent')}
        </a>
        <AmbientField />
        <Header onOpenSections={openSheet} />
        <main id="content" tabIndex={-1} className="outline-none">
          <Overview />
          <SectionsBelow />
        </main>
        <Dock onOpenSections={openSheet} />
        <AnimatePresence>
          {sheetOpen && <SectionSheet key="sheet" onClose={() => setSheetOpen(false)} />}
        </AnimatePresence>
        <Suspense fallback={null}>
          <AnimatePresence>{view && <DetailWindow key="detail" view={view} />}</AnimatePresence>
        </Suspense>
      </LazyMotion>
    </MotionConfig>
  )
}
