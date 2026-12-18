import Link from 'next/link'
import { PillLink } from './PillLink'
import { Locale, Translation, localeHref, translations } from './translation'
import {
  ABN_DISPLAY,
  EMAIL,
  EMAIL_LINK,
  GITHUB_LINK,
  PHONE_LINK,
  PHONE_NUMBER_DISPLAY,
} from './site'

const languageOptions: Array<{ code: Locale; shortLabel: string; name: string }> = [
  { code: 'en', shortLabel: 'EN', name: 'English' },
  { code: 'es', shortLabel: 'ES', name: 'Español' },
]

type ChromeProps = {
  t: Translation
  locale: Locale
  /** The page's English address; the toggle links to it in each language. */
  basePath: '/' | '/projects'
}

function LanguageToggle({ t, locale, basePath }: ChromeProps) {
  return (
    <div
      role="group"
      aria-label={t.localeSwitch.label}
      className="relative isolate flex rounded-full bg-white p-1"
    >
      {/* Slides under the current language. */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 -z-10 w-9 rounded-full bg-ink transition-transform duration-300 ease-out ${
          locale === 'es' ? 'translate-x-full' : ''
        }`}
      />
      {languageOptions.map((option) => (
        <Link
          key={option.code}
          href={localeHref(basePath, option.code)}
          hrefLang={option.code}
          lang={option.code}
          aria-label={`${option.shortLabel}, ${option.name}`}
          aria-current={locale === option.code ? 'true' : undefined}
          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300 md:h-8 ${
            locale === option.code ? 'text-salt' : 'text-ink hover:text-jacaranda'
          }`}
          prefetch={false}
          scroll={false}
        >
          {option.shortLabel}
        </Link>
      ))}
    </div>
  )
}

/**
 * A nav label that keeps its width when the language changes. Both languages
 * share one grid cell, so the longer one sets the width and they cross-fade.
 */
function SteadyLabel({
  locale,
  pick,
  onlyFrom = '',
}: {
  locale: Locale
  pick: (t: Translation) => string
  /** Display classes for the hidden language, to reserve width at some sizes only. */
  onlyFrom?: string
}) {
  return (
    <span className="grid justify-items-center">
      {languageOptions.map(({ code }) => (
        <span
          key={code}
          aria-hidden={code === locale ? undefined : true}
          className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ${
            code === locale ? '' : `invisible opacity-0 ${onlyFrom}`
          }`}
        >
          {pick(translations[code])}
        </span>
      ))}
    </span>
  )
}

export function SiteNav({ t, locale, basePath }: ChromeProps) {
  const links = [
    { hash: '#work', pick: (copy: Translation) => copy.nav.work },
    { hash: '#how', pick: (copy: Translation) => copy.nav.how },
    { hash: '#faq', pick: (copy: Translation) => copy.nav.faq },
  ]

  return (
    <header className="z-50 bg-salt md:sticky md:top-0">
      {/* One set of links: a second row on mobile, inline from md up. */}
      <nav
        aria-label={t.nav.label}
        className="page-frame flex flex-wrap items-center gap-x-2 gap-y-2 pb-2 pt-4 sm:gap-x-3 md:flex-nowrap md:py-5"
      >
        <Link
          href={localeHref('/', locale)}
          aria-label={t.a11y.home}
          className="mr-auto flex items-center gap-3 rounded-full"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-tram font-display text-base text-wattle">
            HJ
          </span>
          <span className="hidden font-display text-lg tracking-tight sm:inline md:hidden lg:inline">
            Hunter Johnstone
          </span>
        </Link>

        <ul className="order-last -mx-3 flex w-[calc(100%+1.5rem)] flex-wrap max-[359px]:-mx-2 max-[359px]:w-[calc(100%+1rem)] items-center md:order-none md:mx-0 md:w-auto md:flex-nowrap">
          {links.map((link) => (
            <li key={link.hash}>
              <Link
                href={localeHref('/', locale, link.hash)}
                className="flex h-11 items-center whitespace-nowrap rounded-full px-3 text-[0.9375rem] font-semibold max-[359px]:px-2 transition-colors hover:bg-white md:h-10 md:px-4"
              >
                <SteadyLabel locale={locale} pick={link.pick} onlyFrom="hidden md:block" />
              </Link>
            </li>
          ))}
        </ul>

        <LanguageToggle t={t} locale={locale} basePath={basePath} />
        <PillLink href={localeHref('/', locale, '#contact')} size="md">
          <SteadyLabel locale={locale} pick={(copy) => copy.ctas.quote} />
        </PillLink>
      </nav>
    </header>
  )
}

export function SiteFooter({ t, locale, basePath }: ChromeProps) {
  const linkClass =
    'inline-flex min-h-[2.75rem] items-center underline decoration-2 decoration-transparent underline-offset-4 transition-colors hover:decoration-current'

  return (
    <footer className="page-frame flex flex-col gap-6 pb-12 pt-16 text-[0.9375rem] lg:flex-row lg:items-center lg:justify-between lg:pt-24">
      <p>
        © {new Date().getFullYear()} Hunter Johnstone
        <span className="block sm:ml-5 sm:inline">ABN {ABN_DISPLAY}</span>
      </p>
      <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap sm:items-center">
        <a href={EMAIL_LINK} className={linkClass}>
          {EMAIL}
        </a>
        <a href={PHONE_LINK} className={linkClass}>
          {PHONE_NUMBER_DISPLAY}
        </a>
        <a
          href={GITHUB_LINK}
          className={linkClass}
          aria-label={t.a11y.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <div className="mt-3 self-start sm:mt-0">
          <LanguageToggle t={t} locale={locale} basePath={basePath} />
        </div>
      </div>
    </footer>
  )
}
