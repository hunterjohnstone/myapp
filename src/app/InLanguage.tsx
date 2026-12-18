'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Shows a page in the language of the current address: Spanish under /es,
 * English everywhere else.
 *
 * A layout hands in both versions, because a layout stays in place when the
 * visitor switches language. The page then changes where it stands: the toggle
 * slides, the scroll position holds and no animation restarts. Rendering each
 * language from its own page file would rebuild the whole page on every switch.
 */
export function InLanguage({ en, es }: { en: ReactNode; es: ReactNode }) {
  const pathname = usePathname()
  return pathname === '/es' || pathname.startsWith('/es/') ? es : en
}
