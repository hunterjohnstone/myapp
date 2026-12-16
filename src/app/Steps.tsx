import type { ReactNode } from 'react'
import type { Translation } from './translation'
import { Wash } from './Wash'

/** Step 1: the things that are broken drift past while a message is typed. */
function BrokenThings({ items }: { items: readonly string[] }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-2.5">
        {[0, 1, 2].map((row) => {
          // Each row starts at a different item so the same words never line up.
          const start = row * 3
          const ordered = [...items.slice(start), ...items.slice(0, start)]
          return (
            <div key={row} className={`pill-row ${row === 1 ? 'pill-row--reverse' : ''}`}>
              {[...ordered, ...ordered].map((item, index) => (
                <span
                  key={index}
                  className="mr-2.5 whitespace-nowrap rounded-full bg-white/60 px-3.5 py-1.5 text-[0.9375rem] font-semibold text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          )
        })}
      </div>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-[1.75rem] rounded-bl-md bg-ink px-7 py-6">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="typing h-3.5 w-3.5 rounded-full bg-wattle"
            style={{ animationDelay: `${dot * 160}ms` }}
          />
        ))}
      </div>
    </div>
  )
}

/** Step 2: one lap of the ring at a time, with a 1 in the middle of the 0. */
function ShortCycles() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="absolute inset-0 m-auto h-[78%] max-h-48 w-auto"
    >
      <circle cx="100" cy="100" r="76" strokeWidth="30" className="fill-none stroke-white/40" />
      <circle
        cx="100"
        cy="100"
        r="76"
        strokeWidth="30"
        strokeLinecap="round"
        strokeDasharray="88 389.5"
        className="lap fill-none stroke-wattle"
      />
      <rect x="86" y="66" width="28" height="68" rx="14" className="fill-white" />
    </svg>
  )
}

/** Step 3: your product, with me still attached to the corner. */
function HandedOver() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 m-auto h-fit w-[min(14rem,74%)] md:w-[13.5rem] md:-translate-x-4 md:scale-[0.8] lg:w-[min(14rem,74%)] lg:translate-x-0 lg:scale-100"
    >
      <div className="sway-soft relative -rotate-3">
        <div className="overflow-hidden rounded-inner bg-white">
          <div className="flex gap-1.5 bg-ink px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-galah" />
            <span className="h-2.5 w-2.5 rounded-full bg-wattle" />
            <span className="h-2.5 w-2.5 rounded-full bg-salt" />
          </div>
          <div className="flex items-center justify-between px-5 pb-11 pt-6">
            <span className="h-14 w-14 rounded-full border-[1rem] border-jacaranda" />
            <span className="h-14 w-5 rounded-full bg-galah" />
            <span className="h-14 w-5 rounded-full bg-wattle" />
            <span className="h-14 w-5 rounded-full bg-tram" />
          </div>
        </div>
        <span className="absolute -bottom-6 -right-4 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-wattle font-display text-2xl text-ink">
          <span className="ping absolute inset-0 rounded-full bg-wattle" />
          <span className="relative">HJ</span>
        </span>
      </div>
    </div>
  )
}

// The fade keeps text on a solid palette colour, whatever the wash is doing.
const styles = [
  { wash: 'galah', card: 'bg-galah text-ink lg:min-h-[20rem]', fade: 'from-galah' },
  { wash: 'jacaranda', card: 'bg-jacaranda text-white lg:min-h-[24rem]', fade: 'from-jacaranda' },
  { wash: 'tram', card: 'bg-tram text-salt lg:min-h-[29rem]', fade: 'from-tram' },
] as const

/** Three cards, each standing taller than the last. */
export function Steps({ t }: { t: Translation }) {
  const art: ReactNode[] = [
    <BrokenThings key="1" items={t.how.broken} />,
    <ShortCycles key="2" />,
    <HandedOver key="3" />,
  ]

  return (
    <ol className="mt-10 grid items-end gap-4 md:grid-cols-3 lg:mt-0 lg:gap-6">
      {t.how.steps.map((step, index) => {
        const { wash, card, fade } = styles[index]
        return (
          <li
            key={step}
            data-reveal="card"
            data-live
            className={`relative isolate flex min-h-[20rem] flex-col overflow-hidden md:min-h-[23rem] rounded-card-sm sm:rounded-card ${card}`}
          >
            <Wash name={wash} />
            <span
              aria-hidden="true"
              className={`absolute inset-0 -z-10 bg-gradient-to-t from-35% to-transparent to-70% ${fade}`}
            />
            <div className="relative flex-1">{art[index]}</div>
            <div className="flex items-center gap-4 p-7 pt-4 md:flex-col md:items-start md:gap-3 md:p-6 md:pt-4 xl:flex-row xl:items-center xl:gap-4 xl:p-7 xl:pt-4">
              <span
                aria-hidden="true"
                className="font-display text-5xl leading-[0.85] xl:text-6xl xl:leading-[0.85]"
              >
                {index + 1}
              </span>
              <span className="font-display text-xl leading-tight tracking-tight xl:text-[1.375rem] xl:leading-[1.2]">
                {step}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
