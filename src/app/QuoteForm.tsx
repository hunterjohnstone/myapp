'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { pillClass } from './PillLink'
import { EMAIL, emailLink } from './site'
import type { Locale, Translation } from './translation'

// The limits the function applies to each request (infra/quote/index.mjs). Change them together.
const LIMITS = { name: 100, email: 254, message: 4000 }
const EMAIL_SHAPE = String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`

// The form has two looks. On a small screen each field is a white block straight on the yellow
// card, like the questions above it, and the block is the whole thing you tap. From `lg` up the
// form sits in a white browser window, like the one drawn in the "Web applications" card, with
// grey fields inside.
const block = 'rounded-card-sm bg-white px-6 lg:rounded-none lg:bg-transparent lg:p-0'
const label = `${block} grid cursor-text gap-0.5 pb-3 pt-4 text-sm font-semibold max-lg:focus-within:outline max-lg:focus-within:outline-[3px] max-lg:focus-within:outline-offset-[3px] max-lg:focus-within:outline-ink lg:cursor-auto lg:gap-1.5`
// why max-lg:outline-none: on a small screen the white block around the field shows the focus.
// why never under 16px: iOS zooms the page when a field's text is smaller.
const field =
  'w-full bg-transparent text-lg font-normal max-lg:focus-visible:outline-none lg:rounded-inner lg:bg-salt lg:px-4 lg:text-base'

// why: CloudFront signs each request before handing it to the function, and for a request with
// a body it needs the body's SHA-256 from the sender (infra/site.yml, QuoteFunctionUrl).
async function sha256(text: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

type Props = {
  t: Translation['contact']
  locale: Locale
}

/** The quote form. Each request is emailed to the site's owner by infra/quote/index.mjs. */
export function QuoteForm({ t, locale }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const result = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    // The form is gone once the request is sent, and focus would go with it.
    if (status === 'sent') result.current?.focus()
    // The message appears under the button, which can be below the edge of the screen.
    if (status === 'failed') result.current?.scrollIntoView({ block: 'nearest' })
  }, [status])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const body = JSON.stringify({ ...Object.fromEntries(new FormData(event.currentTarget)), locale })
    setStatus('sending')
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-amz-content-sha256': await sha256(body) },
        body,
      })
      const answer = response.ok ? await response.json() : null
      setStatus(answer?.ok === true ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  return (
    // why a minimum height: it is about the form's own height, so the window keeps its size
    // when the form gives way to the "sent" message.
    <div className="relative lg:flex lg:min-h-[32rem] lg:flex-col lg:overflow-hidden lg:rounded-t-card-sm lg:bg-white">
      <div aria-hidden="true" className="hidden items-center gap-2 px-8 pt-6 lg:flex">
        <span className="h-3.5 w-3.5 rounded-full bg-galah" />
        <span className="h-3.5 w-3.5 rounded-full bg-wattle" />
        <span className="h-3.5 w-3.5 rounded-full bg-tram" />
        <span className="ml-2 h-[1.125rem] flex-1 rounded-full bg-salt" />
      </div>
      <div className="lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-8 lg:pb-14 lg:pt-6">
        {status !== 'sent' && (
          <form onSubmit={submit} className="grid gap-3 lg:gap-4">
            <label className={label}>
              {t.form.name}
              <input
                name="name"
                required
                maxLength={LIMITS.name}
                autoComplete="name"
                className={`${field} h-9 lg:h-12`}
              />
            </label>
            <label className={label}>
              {t.form.email}
              <input
                name="email"
                type="email"
                required
                maxLength={LIMITS.email}
                pattern={EMAIL_SHAPE}
                autoComplete="email"
                className={`${field} h-9 lg:h-12`}
              />
            </label>
            <label className={label}>
              {t.form.message}
              <textarea
                name="message"
                required
                maxLength={LIMITS.message}
                rows={4}
                className={`${field} min-h-28 resize-none py-1 leading-normal lg:min-h-32 lg:resize-y lg:py-3`}
              />
            </label>
            {/* Nobody can see or reach this field, so only a bot fills it in, and the function
                drops any request that has it filled. */}
            <input
              name="leave_blank"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[999px] h-px w-px opacity-0"
            />
            <div className="mt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className={`${pillClass()} disabled:opacity-60`}
              >
                {status === 'sending' ? t.form.sending : t.form.send}
              </button>
            </div>
          </form>
        )}
        {/* Always on the page, so screen readers announce what appears in it. */}
        <p
          ref={result}
          role="status"
          tabIndex={-1}
          className={
            status === 'sent'
              ? `${block} flex items-center gap-4 py-5 font-display text-xl leading-snug tracking-tight focus:outline-none`
              : `${block} scroll-mb-10 py-5 leading-normal empty:hidden [&:not(:empty)]:mt-3 lg:[&:not(:empty)]:mt-5`
          }
        >
          {status === 'sent' && (
            <>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wattle">
                <Check aria-hidden="true" size={22} strokeWidth={2.75} />
              </span>
              {t.form.sent}
            </>
          )}
          {status === 'failed' && (
            <>
              {t.form.failed}{' '}
              <a
                href={emailLink(t.emailSubject)}
                className="font-semibold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
              >
                {EMAIL}
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
