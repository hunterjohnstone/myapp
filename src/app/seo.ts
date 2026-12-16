import type { Metadata } from 'next'
import { Locale, localeHref, translations } from './translation'

type Page = { path: '/' | '/projects'; locale: Locale }

/** Per-page, per-language metadata, including the share image. */
export function pageMetadata({ path, locale }: Page): Metadata {
  const { meta } = translations[locale]
  const isHome = path === '/'
  const title = isHome ? meta.homeTitle : `${meta.projectsTitle} | Hunter Johnstone`
  const description = isHome ? meta.homeDescription : meta.projectsDescription
  const url = localeHref(path, locale)
  const image = {
    url: `/share/share-${locale}.png`,
    width: 1200,
    height: 630,
    alt: meta.shareAlt,
  }

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: localeHref(path, 'en'), es: localeHref(path, 'es') },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Hunter Johnstone',
      type: 'website',
      locale: locale === 'es' ? 'es' : 'en_AU',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
