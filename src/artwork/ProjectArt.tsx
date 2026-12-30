import type { Project } from '@/data/projects'
import { AzTourismArt } from './AzTourismArt'
import { CodeClashArt } from './CodeClashArt'
import { GeminiArt } from './GeminiArt'
import { SqlArt } from './SqlArt'

const drawings = {
  aztourism: AzTourismArt,
  codeclash: CodeClashArt,
  gemini: GeminiArt,
  sql: SqlArt,
} satisfies Record<Project['art'], () => React.JSX.Element>

/** The drawn cover of a project. */
export function ProjectArt({ art }: { art: Project['art'] }) {
  const Drawing = drawings[art]
  return <Drawing />
}
