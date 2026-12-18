import type { ReactNode } from 'react'
import { InLanguage } from '../InLanguage'
import { ProjectsPage } from '../ProjectsPage'

// The project list lives here rather than in the page files below, so switching
// language updates it in place. See InLanguage.tsx.
export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* First, so the marker it holds sits at the top of the page. See PageTop.tsx. */}
      {children}
      <InLanguage en={<ProjectsPage locale="en" />} es={<ProjectsPage locale="es" />} />
    </>
  )
}
