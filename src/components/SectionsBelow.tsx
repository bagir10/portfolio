import { useEffect, useState, type ComponentType } from 'react'

/** Every section under the first screen is a file of its own, in page order. */
const files: (() => Promise<{ default: ComponentType }>)[] = [
  () => import('@/sections/Experience'),
  () => import('@/sections/Projects'),
  () => import('@/sections/Certifications'),
  () => import('@/sections/Courses'),
  () => import('@/sections/Skills'),
  () => import('@/sections/Honors'),
  () => import('@/sections/GitHub'),
  () => import('@/sections/Contact'),
]

const pause = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

/**
 * Downloads all sections at once but puts them on the page one after another, with a short
 * breath in between, so a phone stays responsive while the long page is being built.
 */
export function SectionsBelow() {
  const [ready, setReady] = useState<ComponentType[]>([])

  useEffect(() => {
    let active = true
    // A dropped connection gets a second chance.
    const downloads = files.map((load) => load().catch(() => pause(1500).then(load)))
    void (async () => {
      for (const download of downloads) {
        const { default: Section } = await download
        if (!active) return
        setReady((sections) => [...sections, Section])
        await pause(16)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      {ready.map((Section, index) => (
        <Section key={index} />
      ))}
      {ready.length < files.length && <div className="min-h-screen border-t border-line" />}
    </>
  )
}
