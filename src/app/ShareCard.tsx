import { MemberCard } from './MemberCard'
import { translations, type Locale } from './translation'

/**
 * Template for the social share images. Its pages end in `.dev.tsx`, which
 * next.config.js only treats as pages in development, so the built site has
 * no /share-card.
 *
 * To update the images, run the dev server, open /share-card and
 * /share-card/es at 1200x630 and save the screenshots as
 * public/share/share-en.png and share-es.png.
 */
export function ShareCard({ locale }: { locale: Locale }) {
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
