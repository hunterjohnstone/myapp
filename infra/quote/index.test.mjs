// Run with `npm test`.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { LIMITS, createHandler } from './index.mjs'

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'We need a booking tool.\nCan you quote it?',
  leave_blank: '',
  locale: 'en',
}

// A request shaped the way a Lambda function URL delivers it.
const post = (body, extra = {}) => ({
  requestContext: { http: { method: 'POST' } },
  body: typeof body === 'string' ? body : JSON.stringify(body),
  isBase64Encoded: false,
  ...extra,
})

function setup({ failWith } = {}) {
  const sent = []
  const handler = createHandler({
    to: 'owner@example.com',
    from: 'Quote form <quotes@example.com>',
    send: async (mail) => {
      if (failWith) throw failWith
      sent.push(mail)
    },
  })
  return { handler, sent }
}

const answer = async (handler, event) => {
  const response = await handler(event)
  return { status: response.statusCode, ...JSON.parse(response.body) }
}

test('a complete request is emailed to the owner, with replies going to the sender', async () => {
  const { handler, sent } = setup()
  assert.deepEqual(await answer(handler, post(valid)), { status: 200, ok: true })
  assert.deepEqual(sent, [
    {
      from: 'Quote form <quotes@example.com>',
      to: 'owner@example.com',
      replyTo: 'ada@example.com',
      subject: 'Quote request from Ada Lovelace',
      text: 'We need a booking tool.\nCan you quote it?\n\n--\nAda Lovelace\nada@example.com\nSent from the quote form on the English page.',
    },
  ])
})

test('the email says when the request came from the Spanish page', async () => {
  const { handler, sent } = setup()
  await handler(post({ ...valid, name: 'Íñigo Núñez', locale: 'es' }))
  assert.match(sent[0].text, /on the Spanish page\.$/)
  assert.equal(sent[0].subject, 'Quote request from Íñigo Núñez')
})

test('a body sent as base64 is read the same way', async () => {
  const { handler, sent } = setup()
  const body = Buffer.from(JSON.stringify(valid)).toString('base64')
  assert.equal((await answer(handler, post(body, { isBase64Encoded: true }))).status, 200)
  assert.equal(sent.length, 1)
})

test('answers are never cached', async () => {
  const { handler } = setup()
  const response = await handler(post(valid))
  assert.equal(response.headers['cache-control'], 'no-store')
  assert.equal(response.headers['content-type'], 'application/json')
})

test('only POST is accepted', async () => {
  const { handler, sent } = setup()
  const event = { requestContext: { http: { method: 'GET' } } }
  assert.deepEqual(await answer(handler, event), { status: 405, ok: false, error: 'method' })
  assert.deepEqual(await answer(handler, {}), { status: 405, ok: false, error: 'method' })
  assert.equal(sent.length, 0)
})

test('a body that is not a JSON object is refused', async () => {
  const { handler, sent } = setup()
  for (const body of ['', 'name=Ada', '[]', '"text"', 'null', '{"name":']) {
    assert.deepEqual(await answer(handler, post(body)), { status: 400, ok: false, error: 'invalid' }, body)
  }
  assert.equal(sent.length, 0)
})

test('missing, mistyped and overlong fields are named', async () => {
  const { handler, sent } = setup()
  const cases = [
    [{ ...valid, name: '' }, ['name']],
    [{ ...valid, name: '   ' }, ['name']],
    [{ ...valid, name: 'a'.repeat(LIMITS.name + 1) }, ['name']],
    [{ ...valid, name: 42 }, ['name']],
    [{ ...valid, email: 'ada' }, ['email']],
    [{ ...valid, email: 'ada@example' }, ['email']],
    [{ ...valid, email: 'ada @example.com' }, ['email']],
    [{ ...valid, email: `${'a'.repeat(LIMITS.email)}@example.com` }, ['email']],
    [{ ...valid, message: '' }, ['message']],
    [{ ...valid, message: 'a'.repeat(LIMITS.message + 1) }, ['message']],
    [{ ...valid, message: { text: 'hi' } }, ['message']],
    [{}, ['name', 'email', 'message']],
  ]
  for (const [body, fields] of cases) {
    assert.deepEqual(
      await answer(handler, post(body)),
      { status: 400, ok: false, error: 'invalid', fields },
      JSON.stringify(body).slice(0, 60),
    )
  }
  assert.equal(sent.length, 0)
})

test('fields at their limits are accepted', async () => {
  const { handler, sent } = setup()
  const body = {
    ...valid,
    name: 'a'.repeat(LIMITS.name),
    message: 'ñ'.repeat(LIMITS.message),
  }
  assert.equal((await answer(handler, post(body))).status, 200)
  assert.equal(sent.length, 1)
})

test('a far larger body is refused before it is read', async () => {
  const { handler, sent } = setup()
  const body = { ...valid, message: 'a'.repeat(40_000) }
  assert.deepEqual(await answer(handler, post(body)), { status: 413, ok: false, error: 'too-large' })
  assert.equal(sent.length, 0)
})

test('a request with the hidden field filled in is dropped, and told it worked', async () => {
  const { handler, sent } = setup()
  const body = { ...valid, leave_blank: 'https://spam.example' }
  assert.deepEqual(await answer(handler, post(body)), { status: 200, ok: true })
  assert.equal(sent.length, 0)
})

test('line breaks cannot add headers through the name or the address', async () => {
  const { handler, sent } = setup()
  const body = { ...valid, name: 'Ada\r\nBcc: other@example.com', email: 'ada@example.com\nCc: x@y.z' }
  // The address is refused outright: a space is not part of an email address.
  assert.deepEqual((await answer(handler, post(body))).fields, ['email'])
  await handler(post({ ...valid, name: body.name }))
  assert.equal(sent[0].subject, 'Quote request from Ada Bcc: other@example.com')
  assert.doesNotMatch(sent[0].subject, /[\r\n]/)
})

test('a message keeps its line breaks and loses other control characters', async () => {
  const { handler, sent } = setup()
  await handler(post({ ...valid, message: '  One\r\nTwo\u0000\u0007\n\n\tThree  ' }))
  assert.ok(sent[0].text.startsWith('One\nTwo\n\n\tThree\n\n--\n'))
})

test('a delivery failure is reported without its details', async () => {
  const error = Object.assign(new Error('Email address is not verified.'), { name: 'MessageRejected' })
  const { handler } = setup({ failWith: error })
  const logged = []
  const original = console.error
  console.error = (...parts) => logged.push(parts.join(' '))
  try {
    assert.deepEqual(await answer(handler, post(valid)), { status: 502, ok: false, error: 'send' })
  } finally {
    console.error = original
  }
  assert.deepEqual(logged, ['Quote email not sent: MessageRejected Email address is not verified.'])
  assert.doesNotMatch(logged[0], /Ada|booking/)
})
