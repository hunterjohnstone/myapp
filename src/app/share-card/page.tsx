import { notFound } from 'next/navigation'
import { MemberCard } from '../MemberCard'
import { getLocale, translations, type PageSearchParams } from '../translation'

// Template for the social share images; only available in development.
// To update them, open /share-card and /share-card?lang=es at 1200x630 and save
// the screenshots as public/share/share-en.png and share-es.png.
export default async function ShareCard({ searchParams }: { searchParams: PageSearchParams }) {
  // Reading searchParams first keeps this route dynamic, so production sends a
  // real 404 status rather than a prerendered page.
  const locale = await getLocale(searchParams)
  if (process.env.NODE_ENV === 'production') notFound()

  const t = translations[locale]

  return (
    <main
      lang={locale}
      className="flex h-[630px] w-[1200px] items-center justify-between overflow-hidden bg-salt px-16"
    >
      <div>
        <h1
          className={`whitespace-pre-line font-display leading-[0.94] tracking-[-0.035em] ${
            locale === 'es' ? 'text-[70px]' : 'text-[84px]'
          }`}
        >
          {t.hero.title}
        </h1>
        <p className="mt-9 text-3xl">hunterjohnstone.com</p>
      </div>
      <div className="relative w-[18.5rem] shrink-0">
        <MemberCard />
      </div>
    </main>
  )
}
