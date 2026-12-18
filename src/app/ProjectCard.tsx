import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PortalGraphic } from './BitGraphics'
import type { Project, Translation } from './translation'

type Props = {
  project: Project
  t: Translation
  /** `summary` shows the one-line result; `full` shows the description. */
  detail: 'summary' | 'full'
  headingLevel: 'h2' | 'h3'
  sizes: string
  priority?: boolean
}

export function ProjectCard({
  project,
  t,
  detail,
  headingLevel: Heading,
  sizes,
  priority = false,
}: Props) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-card-sm bg-white p-3 transition-transform duration-300 ease-out hover:-rotate-1 sm:rounded-card"
    >
      <div className="relative aspect-[2120/1000] overflow-hidden rounded-[0.875rem] bg-salt sm:rounded-inner">
        {project.preview ? (
          <Image
            src={project.preview}
            alt=""
            fill
            sizes={sizes}
            className="object-cover"
            preload={priority}
            fetchPriority={priority ? 'high' : undefined}
          />
        ) : (
          <PortalGraphic className="absolute inset-0 h-full w-full bg-jacaranda" />
        )}
        {/* Keeps white screenshots from dissolving into the white card. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-ink/10"
        />
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
        <Heading className="font-display text-2xl leading-[1.1] tracking-tight">
          {detail === 'full' ? project.name : project.shortName}
        </Heading>
        <p className="mt-2.5 leading-normal">
          {detail === 'full' ? project.description : project.result}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <span className="flex min-h-[2.5rem] flex-wrap items-center gap-2">
            {[project.type, project.sector].map((tag) => (
              <span key={tag} className="rounded-full bg-salt px-3 py-1 text-sm font-semibold">
                {tag}
              </span>
            ))}
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-salt transition-colors group-hover:bg-jacaranda group-hover:text-white">
            <ArrowUpRight
              aria-hidden="true"
              size={20}
              strokeWidth={2.5}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
          <span className="sr-only">
            {t.projects.visit} ({t.projects.newTab})
          </span>
        </div>
      </div>
    </a>
  )
}
