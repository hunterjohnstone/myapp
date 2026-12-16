import type { Translation } from './translation'

// Small 0s and 1s in front of the project names.
const bitMarks = [
  'h-4 w-4 rounded-full border-[5px] border-jacaranda',
  'h-5 w-1.5 rounded-full bg-tram',
  'h-4 w-4 rounded-full border-[5px] border-galah',
  'h-5 w-1.5 rounded-full bg-jacaranda',
]

/** Slow strip of project names. Pauses on hover; wraps when motion is reduced. */
export function ProjectMarquee({ projects }: { projects: Translation['projects']['items'] }) {
  return (
    <div className="marquee -mx-5 mt-4 sm:mx-0" data-live>
      <div className="marquee__track font-display text-xl tracking-tight sm:text-2xl">
        {/* The second copy makes the loop seamless and is hidden from readers. */}
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className="marquee__list">
            {projects.map((project, index) => (
              <li key={project.url} className="flex items-center gap-2.5 whitespace-nowrap py-1 pr-10">
                <span
                  aria-hidden="true"
                  className={`shrink-0 ${bitMarks[index % bitMarks.length]}`}
                />
                {project.shortName}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
