import type { Translation } from './translation'

/** Renders nothing until real quotes are added in translation.ts. */
export function Testimonials({ t }: { t: Translation }) {
  const { heading, items } = t.testimonials
  if (items.length === 0) return null

  return (
    <section aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" data-reveal className="section-heading">
        {heading}
      </h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-14 lg:gap-6">
        {items.map((item) => (
          <li key={item.name} data-reveal="card" className="rounded-card-sm bg-galah p-7 sm:rounded-card sm:p-8">
            <blockquote className="font-display text-xl leading-tight sm:text-2xl">
              {item.quote}
            </blockquote>
            <p className="mt-6">
              <span className="font-semibold">{item.name}</span>, {item.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
