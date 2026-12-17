import type { Metadata } from 'next'
import { SiteFooter, SiteNav } from '../Chrome'
import { Motion } from '../Motion'
import { ProjectCard } from '../ProjectCard'
import { pageMetadata } from '../seo'
import { getLocale, translations, type PageSearchParams } from '../translation'

type Props = {
  searchParams: PageSearchParams
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return pageMetadata({ path: '/projects', locale: await getLocale(searchParams) })
}

export default async function ProjectsPage({ searchParams }: Props) {
  const locale = await getLocale(searchParams)
  const t = translations[locale]

  return (
    <div lang={locale} className="overflow-x-clip">
      <a className="skip-link" href="#content">
        {t.a11y.skipToContent}
      </a>
      <Motion key={locale} />
      <SiteNav t={t} locale={locale} basePath="/projects" />

      <main id="content" className="page-frame pt-10 lg:pt-20">
        <h1 className="rise font-display text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[0.95] tracking-[-0.035em]">
          {t.projects.pageHeading}
        </h1>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {t.projects.items.map((project, index) => (
            <li
              key={project.url}
              // The first row is on screen at load, so it enters with the heading.
              {...(index < 3
                ? { className: 'rise', style: { animationDelay: `${120 + index * 90}ms` } }
                : { 'data-reveal': 'card' })}
            >
              <ProjectCard
                project={project}
                t={t}
                detail="full"
                headingLevel="h2"
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 44vw, 92vw"
                priority={index === 0}
              />
            </li>
          ))}
        </ul>
      </main>

      <SiteFooter t={t} locale={locale} basePath="/projects" />
    </div>
  )
}
