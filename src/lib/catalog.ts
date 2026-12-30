import { certifications } from '@/data/certifications'
import { courses } from '@/data/courses'
import { honors } from '@/data/honors'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'
import type { Collection, Localized, ViewPath } from '@/data/types'

/** Every item that has a detail window, by collection and in display order. */
export const catalog = { projects, certifications, courses, skills, honors }

export const viewOf = (collection: Collection, slug: string): ViewPath => `${collection}/${slug}`

export function splitView(view: ViewPath): { collection: Collection; slug: string } {
  const [collection, slug] = view.split('/')
  return { collection: collection as Collection, slug }
}

/** Name of an item in both languages, or undefined when nothing has that address. */
export function titleOf(view: ViewPath): Localized | undefined {
  const { collection, slug } = splitView(view)
  switch (collection) {
    case 'projects':
      return projects.find((item) => item.slug === slug)?.title
    case 'certifications':
      return certifications.find((item) => item.slug === slug)?.title
    case 'courses': {
      const course = courses.find((item) => item.slug === slug)
      return course && { en: course.title, az: course.title }
    }
    case 'skills':
      return skills.find((item) => item.slug === slug)?.name
    case 'honors':
      return honors.find((item) => item.slug === slug)?.title
  }
}

/** The items before and after this one; the list wraps around. */
export function neighbours(view: ViewPath): { previous: ViewPath; next: ViewPath } {
  const { collection, slug } = splitView(view)
  const slugs = catalog[collection].map((item) => item.slug)
  const index = slugs.indexOf(slug)
  const at = (offset: number) => viewOf(collection, slugs[(index + offset + slugs.length) % slugs.length])
  return { previous: at(-1), next: at(1) }
}
