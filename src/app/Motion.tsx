'use client'

import { useEffect } from 'react'

const STAGGER_MS = 90

/**
 * Drives scroll motion for the page it sits in. The styles live in globals.css.
 *
 * - `data-reveal`: rises into place the first time it scrolls into view.
 * - `data-live`: runs its looping animation only while on screen.
 *
 * Content is visible by default and only hidden here, below the fold, so the
 * page still reads normally without JavaScript or with reduced motion.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pending = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    ).filter((element) => element.getBoundingClientRect().top > window.innerHeight)
    pending.forEach((element) => element.classList.add('reveal-pending'))

    const reveal = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement
            element.style.transitionDelay = `${index * STAGGER_MS}ms`
            element.classList.remove('reveal-pending')
            reveal.unobserve(element)
          })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    pending.forEach((element) => reveal.observe(element))

    const live = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-live', entry.isIntersecting)
      })
    })
    document.querySelectorAll('[data-live]').forEach((element) => live.observe(element))

    return () => {
      reveal.disconnect()
      live.disconnect()
      pending.forEach((element) => element.classList.remove('reveal-pending'))
    }
  }, [])

  return null
}
