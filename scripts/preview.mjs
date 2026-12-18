// Serves the built site in out/ the way the file host does, for a last look
// before deploying: `npm run build`, then `npm start`.
//
// A file host only hands back files, so these are the rules it has to follow:
// - /es and /projects are the files es.html and projects.html
// - a trailing slash is redirected away, so each page has one address
// - anything missing gets 404.html with a 404 status
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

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

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  let pathname
  try {
    pathname = path.posix.normalize(decodeURIComponent(url.pathname))
  } catch {
    pathname = '/404'
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    response.writeHead(308, { location: pathname.slice(0, -1) + url.search })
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
