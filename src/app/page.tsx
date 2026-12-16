import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Mail, MessageCircle, Plus } from 'lucide-react'
import {
  AutomationGraphic,
  SupportGraphic,
  ToolsGraphic,
  WebAppGraphic,
} from './BitGraphics'
import { SiteFooter, SiteNav } from './Chrome'
import { MemberCard } from './MemberCard'
import { Motion } from './Motion'
import { PillLink } from './PillLink'
import { ProjectCard } from './ProjectCard'
import { ProjectMarquee } from './ProjectMarquee'
import { Steps } from './Steps'
import { Testimonials } from './Testimonials'
import { Wash } from './Wash'
import { pageMetadata } from './seo'
import { getLocale, localeHref, translations } from './translation'
import {
  EMAIL,
  GITHUB_LINK,
  SITE_URL,
  WHATSAPP_LINK,
  emailLink,
} from './site'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Hunter Johnstone',
  jobTitle: 'Senior full-stack engineer',
  url: SITE_URL,
  sameAs: [GITHUB_LINK],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Melbourne',
    addressCountry: 'AU',
  },
  knowsAbout: [
    'Web applications',
    'Internal tools',
    'Automation',
    'React',
    'Next.js',
    'TypeScript',
  ],
  email: EMAIL,
  telephone: '+61-448-817-307',
  image: `${SITE_URL}/share/share-en.png`,
} as const

type HomeProps = {
  searchParams?: { lang?: string }
}

export function generateMetadata({ searchParams }: HomeProps): Metadata {
  return pageMetadata({ path: '/', locale: getLocale(searchParams) })
}

function Tile({
  className,
  title,
  detail,
  children,
}: {
  className: string
  title: string
  detail: string
  children: ReactNode
}) {
  return (
    <li
      data-reveal="card"
      data-live
      className={`flex min-h-[19rem] flex-col justify-between gap-10 overflow-hidden rounded-card-sm p-7 sm:rounded-card sm:p-8 lg:min-h-[22rem] ${className}`}
    >
      <div>
        <h3 className="font-display text-[1.75rem] leading-none tracking-tight lg:text-4xl">
          {title}
        </h3>
        <p className="mt-3 max-w-[24rem] text-lg leading-snug [text-wrap:balance]">{detail}</p>
      </div>
      {children}
    </li>
  )
}

export default function Home({ searchParams }: HomeProps) {
  const locale = getLocale(searchParams)
  const t = translations[locale]
  const featured = t.projects.items.filter((project) => project.featured)
  const quoteLink = emailLink(t.contact.emailSubject)

  return (
    <div lang={locale} className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <a className="skip-link" href="#content">
        {t.a11y.skipToContent}
      </a>
      <Motion key={locale} />
      <SiteNav t={t} locale={locale} basePath="/" />

      <main
        id="content"
        className="page-frame flex flex-col gap-28 pt-10 md:gap-36 lg:gap-48 lg:pt-20"
      >
        <div>
          {/* Hero */}
          <section className="grid items-center gap-14 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_20rem]">
            <div>
              <h1
                className={`font-display leading-[0.95] tracking-[-0.035em] ${
                  locale === 'es'
                    ? 'text-[clamp(2.25rem,4.8vw,4.25rem)]'
                    : 'text-[clamp(2.75rem,5.8vw,5.25rem)]'
                }`}
              >
                {t.hero.title.split('\n').map((line, index) => (
                  <span
                    key={line}
                    className="rise block"
                    style={{ animationDelay: `${index * 90}ms` }}
                  >
                    {line}{' '}
                  </span>
                ))}
              </h1>
              <p
                className="rise mt-7 max-w-[29rem] text-lg leading-normal sm:text-xl sm:leading-normal"
                style={{ animationDelay: '300ms' }}
              >
                {t.hero.subtitle}
              </p>
              <div
                className="rise mt-9 flex flex-wrap gap-3"
                style={{ animationDelay: '400ms' }}
              >
                <PillLink href={localeHref('/', locale, '#contact')}>{t.ctas.quote}</PillLink>
                <PillLink href={localeHref('/', locale, '#work')} variant="secondary">
                  {t.hero.work}
                </PillLink>
              </div>
            </div>

            <div className="relative mx-auto w-[min(17rem,72vw)] md:mx-0 md:w-full">
              <MemberCard />
            </div>
          </section>

          {/* Proof. TODO(hunter): swap these names for client logos once you
              have the files and permission to show them. */}
          <section aria-labelledby="proof-heading" className="mt-20 lg:mt-32">
            <h2 id="proof-heading">
              {t.proof.label}
            </h2>
            <ProjectMarquee projects={t.projects.items} />
          </section>
        </div>

        {/* How it works: each step stands taller than the last. */}
        <section id="how" aria-labelledby="how-heading" className="relative">
          <h2 id="how-heading" data-reveal className="section-heading lg:absolute lg:left-0 lg:top-0">
            {t.how.heading}
          </h2>
          <Steps t={t} />
        </section>

        {/* What I build */}
        <section aria-labelledby="build-heading">
          <h2 id="build-heading" data-reveal className="section-heading">
            {t.build.heading}
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5 lg:mt-14 lg:gap-6">
            <Tile className="bg-jacaranda text-white md:col-span-6 lg:col-span-7" {...t.build.web}>
              <WebAppGraphic className="-mb-7 w-full max-w-[27rem] self-end sm:-mb-8" />
            </Tile>
            <Tile className="bg-wattle md:col-span-6 lg:col-span-5" {...t.build.tools}>
              <ToolsGraphic className="w-full max-w-[14rem]" />
            </Tile>
            <Tile className="bg-galah md:col-span-6 lg:col-span-5" {...t.build.automation}>
              <AutomationGraphic className="-mx-7 w-[calc(100%+3.5rem)] max-w-none sm:-mx-8 sm:w-[calc(100%+4rem)]" />
            </Tile>
            <Tile className="bg-tram text-salt md:col-span-6 lg:col-span-7" {...t.build.support}>
              <SupportGraphic className="w-full" />
            </Tile>
          </ul>
        </section>

        {/* Selected work */}
        <section id="work" aria-labelledby="work-heading">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-heading" data-reveal className="section-heading">
              {t.projects.heading}
            </h2>
            <PillLink href={localeHref('/projects', locale)} variant="secondary">
              {t.projects.viewAll}
            </PillLink>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
            {featured.map((project) => (
              <li key={project.url} data-reveal="card" className="md:first:col-span-2 lg:first:col-span-1">
                <ProjectCard
                  project={project}
                  t={t}
                  detail="summary"
                  headingLevel="h3"
                  sizes="(min-width: 1024px) 340px, (min-width: 768px) 88vw, 92vw"
                />
              </li>
            ))}
          </ul>
        </section>

        <Testimonials t={t} />

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16"
        >
          <h2 id="faq-heading" data-reveal className="section-heading">
            {t.faq.heading}
          </h2>
          <div className="flex flex-col gap-3">
            {t.faq.items.map((item) => (
              <details key={item.question} data-reveal className="group rounded-card-sm bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-card-sm px-6 py-5 font-display text-lg tracking-tight sm:text-xl">
                  {item.question}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-salt transition-[transform,background-color] duration-200 group-open:rotate-45 group-open:bg-wattle">
                    <Plus aria-hidden="true" size={20} strokeWidth={2.75} />
                  </span>
                </summary>
                <p className="max-w-[36rem] px-6 pb-6 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final call to action */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          data-reveal="card"
          data-live
          className="relative isolate overflow-hidden rounded-card bg-wattle px-7 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-28"
        >
          <Wash name="wattle" />
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-wattle/85 from-20% to-transparent to-65%"
          />
          <h2
            id="contact-heading"
            className="relative max-w-[13ch] font-display text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.035em]"
          >
            {t.contact.heading}
          </h2>
          {/* The address is written out because mail links do nothing for people
              who only use webmail. */}
          <p className="relative mt-7 max-w-[29rem] text-lg leading-normal">
            {t.contact.detail}{' '}
            <a
              href={quoteLink}
              className="font-semibold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
            >
              {EMAIL}
            </a>
          </p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <PillLink href={quoteLink}>
              <Mail aria-hidden="true" size={19} strokeWidth={2.5} />
              {t.ctas.email}
            </PillLink>
            <PillLink href={WHATSAPP_LINK} variant="secondary">
              <MessageCircle aria-hidden="true" size={19} strokeWidth={2.5} />
              {t.ctas.whatsapp}
            </PillLink>
          </div>
        </section>
      </main>

      <SiteFooter t={t} locale={locale} basePath="/" />
    </div>
  )
}
