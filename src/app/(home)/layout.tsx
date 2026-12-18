import type { ReactNode } from 'react'
import { HomePage } from '../HomePage'
import { InLanguage } from '../InLanguage'

// The home page lives here rather than in the page files below, so switching
// language updates it in place. See InLanguage.tsx.
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* First, so the marker it holds sits at the top of the page. See PageTop.tsx. */}
      {children}
      <InLanguage en={<HomePage locale="en" />} es={<HomePage locale="es" />} />
    </>
  )
}
