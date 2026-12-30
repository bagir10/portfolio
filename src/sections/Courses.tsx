import { PlainTile } from '@/artwork/PlainTile'
import { Carousel } from '@/components/Carousel'
import { IssuerBadge } from '@/components/IssuerBadge'
import { Section } from '@/components/Section'
import { SmartImage } from '@/components/SmartImage'
import { ViewLink } from '@/components/ViewLink'
import { courses } from '@/data/courses'
import { useI18n } from '@/lib/i18n'

export default function Courses() {
  const { t, pick, date } = useI18n()
  return (
    <Section id="courses" title={t('coursesTitle')} intro={t('coursesIntro')}>
      <Carousel
        items={courses}
        label={t('coursesTitle')}
        itemClassName="w-[min(76vw,21.5rem)]"
        footer={
          <p className="data text-muted">
            {courses.length} {t('metricCourses')}
          </p>
        }
        renderItem={(course, { copy, near }) => (
          <ViewLink
            view={`courses/${course.slug}`}
            tabIndex={copy ? -1 : undefined}
            className="card group flex h-full flex-col overflow-hidden"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-panel">
              <SmartImage
                image={course.image}
                thumb={course.thumb}
                alt=""
                eager={near}
                sizes="344px"
                className="certificate-image size-full object-contain transition duration-700 ease-studio group-hover:scale-[1.03]"
                fallback={<PlainTile>{course.badge}</PlainTile>}
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-[1.125rem] leading-snug font-semibold tracking-[-0.02em]">{course.title}</h3>
              {course.subtitle && (
                <p className="mt-1.5 text-[0.9375rem] leading-snug text-muted">{pick(course.subtitle)}</p>
              )}
              <div className="mt-auto flex items-center gap-3 pt-5">
                <IssuerBadge text={course.badge} className="size-9 text-[0.8125rem]" />
                <div className="min-w-0">
                  <p className="truncate text-[0.875rem] text-muted">{pick(course.issuer)}</p>
                  <p className="data text-[0.8125rem] text-faint">{date(course.date)}</p>
                </div>
              </div>
            </div>
          </ViewLink>
        )}
      />
    </Section>
  )
}
