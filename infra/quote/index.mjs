// Emails one request from the site's quote form to the site's owner.
//
// On AWS this is the function behind POST /api/quote (infra/site.yml), and the mail goes out
// through SES. `npm start` runs the same code locally with a stand-in that prints the email
// instead of sending it (scripts/preview.mjs).

// The form's own limits (src/app/QuoteForm.tsx). Change them together.
export const LIMITS = { name: 100, email: 254, message: 4000 }
// Room for the longest message in any script, plus the other fields.
const MAX_BODY_BYTES = 32_000
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function reply(statusCode, body) {
  return {
    statusCode,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    body: JSON.stringify(body),
  }
}

const text = (value) => (typeof value === 'string' ? value : '')

// why: the name goes in the subject and the address in the reply-to. A line break in either
// would let a sender add headers of their own.
const oneLine = (value) => text(value).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()

const paragraphs = (value) =>
  text(value)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '')
    .trim()

/**
 * @param {{ send: (mail: object) => Promise<unknown>, to?: string, from?: string }} options
 *   `send` delivers one email; `to` is the site's owner; `from` is the address it is sent as.
 */
export function createHandler({ send, to, from }) {
  return async function handler(event) {
    if (event?.requestContext?.http?.method !== 'POST') {
      return reply(405, { ok: false, error: 'method' })
    }

    const raw = event.isBase64Encoded
      ? Buffer.from(text(event.body), 'base64').toString('utf8')
      : text(event.body)
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      return reply(413, { ok: false, error: 'too-large' })
    }

    let data
    try {
      data = JSON.parse(raw)
    } catch {
      data = null
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return reply(400, { ok: false, error: 'invalid' })
    }

    // The form has a field that people can't see or reach, so only a bot fills it in.
    // why "ok": a bot that is told it failed tries again.
    if (text(data.leave_blank) !== '') return reply(200, { ok: true })

    const name = oneLine(data.name)
    const email = oneLine(data.email)
    const message = paragraphs(data.message)

    const fields = []
    if (!name || name.length > LIMITS.name) fields.push('name')
    if (!EMAIL_SHAPE.test(email) || email.length > LIMITS.email) fields.push('email')
    if (!message || message.length > LIMITS.message) fields.push('message')
    if (fields.length) return reply(400, { ok: false, error: 'invalid', fields })

    const page = data.locale === 'es' ? 'Spanish' : 'English'
    try {
      await send({
        from,
        to,
        // Replying to the email answers the person who asked.
        replyTo: email,
        subject: `Quote request from ${name}`,
        text: `${message}\n\n--\n${name}\n${email}\nSent from the quote form on the ${page} page.`,
      })
    } catch (error) {
      // why not the request itself: it is the visitor's, and these logs are kept.
      console.error('Quote email not sent:', error?.name, error?.message)
      return reply(502, { ok: false, error: 'send' })
    }
    return reply(200, { ok: true })
  }
}

let ses

// The AWS SDK is part of the Lambda runtime. It is loaded here, not at the top of the file,
// so the tests and the local preview can use this file without installing it.
async function sendWithSes(mail) {
  const { SESv2Client, SendEmailCommand } = await import('@aws-sdk/client-sesv2')
  ses ??= new SESv2Client({})
  await ses.send(
    new SendEmailCommand({
      FromEmailAddress: mail.from,
      Destination: { ToAddresses: [mail.to] },
      ReplyToAddresses: [mail.replyTo],
      Content: {
        Simple: {
          Subject: { Data: mail.subject, Charset: 'UTF-8' },
          Body: { Text: { Data: mail.text, Charset: 'UTF-8' } },
        },
      },
    }),
  )
}

export const handler = createHandler({
  send: sendWithSes,
  to: process.env.QUOTE_TO,
  from: process.env.QUOTE_FROM,
})
