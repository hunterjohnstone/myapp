// Serves the built site in out/ the way the file host does, for a last look
// before deploying: `npm run build`, then `npm start`.
//
// A file host only hands back files, so these are the rules it has to follow:
// - /es and /projects are the files es.html and projects.html
// - /es/ and /es.html are redirected to /es, so each page has one address
// - /?lang=es, where Spanish used to live, is redirected to /es
// - anything missing gets 404.html with a 404 status
// The CloudFront function in infra/site.yml has the same rules; change them together.
//
// The quote form posts to /api/quote. Here that runs the function AWS runs
// (infra/quote/index.mjs), with the email printed in this terminal instead of sent.
// Start with QUOTE_FAIL=1 to see what the form does when sending fails.
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHandler } from '../infra/quote/index.mjs'

const root = fileURLToPath(new URL('../out', import.meta.url))
const port = Number(process.env.PORT) || 3000

const types = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
}

async function send(response, status, file) {
  const body = await readFile(path.join(root, file))
  response.writeHead(status, {
    'content-type': types[path.extname(file)] ?? 'application/octet-stream',
  })
  response.end(body)
}

const quote = createHandler({
  to: 'the site owner',
  from: 'Quote form <quotes@localhost>',
  send: async (mail) => {
    if (process.env.QUOTE_FAIL) throw new Error('QUOTE_FAIL is set')
    console.log(
      `\n--- Quote request (printed, not sent) ---\nTo: ${mail.to}\nReply-To: ${mail.replyTo}\nSubject: ${mail.subject}\n\n${mail.text}\n---`,
    )
  },
})

async function quoteRequest(request, response) {
  const chunks = []
  for await (const chunk of request) chunks.push(chunk)
  const body = Buffer.concat(chunks)

  // CloudFront signs the request for the function, and needs the body's SHA-256 from the
  // sender to do it. On AWS a missing or wrong one is refused, which a visitor sees as the
  // 404 page.
  const hash = createHash('sha256').update(body).digest('hex')
  if (body.length && request.headers['x-amz-content-sha256'] !== hash) {
    await send(response, 404, '/404.html')
    return
  }

  const answer = await quote({
    requestContext: { http: { method: request.method } },
    body: body.toString('utf8'),
    isBase64Encoded: false,
  })
  response.writeHead(answer.statusCode, answer.headers)
  response.end(answer.body)
}

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  let pathname
  try {
    pathname = path.posix.normalize(decodeURIComponent(url.pathname))
  } catch {
    pathname = '/404'
  }

  if (pathname === '/api/quote') {
    await quoteRequest(request, response)
    return
  }

  let to = pathname
  const query = new URLSearchParams(url.search)
  const oldSpanish =
    (query.get('lang') ?? '').toLowerCase() === 'es' && !/^\/es(\/|$)/.test(pathname)
  if (oldSpanish) {
    to = '/es' + (pathname === '/' ? '' : pathname)
    query.delete('lang')
  }
  if (to.endsWith('/index.html')) to = to.slice(0, -10)
  else if (to.endsWith('.html')) to = to.slice(0, -5)
  if (to.length > 1 && to.endsWith('/')) to = to.slice(0, -1)

  if (to !== pathname) {
    const rest = query.toString()
    response.writeHead(301, { location: to + (rest ? `?${rest}` : '') })
    response.end()
    return
  }

  const file = pathname === '/' ? '/index.html' : path.extname(pathname) ? pathname : `${pathname}.html`
  try {
    await send(response, 200, file)
  } catch {
    await send(response, 404, '/404.html')
  }
}).listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}`)
})
