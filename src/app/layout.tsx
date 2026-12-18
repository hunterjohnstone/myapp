import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import { SITE_URL } from './site'
import { colors } from './tokens'
import './globals.css'

// One variable file covers every weight on the site.
const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
})

// Titles, descriptions and share images are set per page and language in seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  keywords: [
    'Hunter Johnstone',
    'full-stack engineer Melbourne',
    'web applications',
    'internal tools',
    'automation',
    'Next.js',
  ],
  authors: [{ name: 'Hunter Johnstone' }],
  creator: 'Hunter Johnstone',
  icons: {
    icon: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: colors.salt,
}

// Vercel's visitor stats only work on Vercel, so other hosts leave them out.
const onVercel = process.env.VERCEL === '1'

// Spanish used to live at ?lang=es. A file host can't read that, so old links
// are sent on to /es here, before the English page shows.
const oldSpanishLinks = `(function () {
  var query = new URLSearchParams(location.search)
  if ((query.get('lang') || '').toLowerCase() !== 'es') return
  var path = location.pathname.replace(/\\/$/, '')
  if (/^\\/es(\\/|$)/.test(path)) return
  query.delete('lang')
  var rest = query.toString()
  location.replace('/es' + path + (rest ? '?' + rest : '') + location.hash)
})()`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // The scroll attribute keeps page changes instant while in-page links glide.
    <html lang="en" className={figtree.variable} data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: oldSpanishLinks }} />
      </head>
      <body className="bg-salt font-sans text-ink antialiased">
        {children}
        {onVercel && (
          <>
            <SpeedInsights />
            <Analytics />
          </>
        )}
      </body>
    </html>
  )
}
