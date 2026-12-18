// Makes a WebP copy of each project screenshot in public/work at every width
// the site asks for. The site is built to plain files, so nothing can resize
// images on request. `npm run dev` and `npm run build` run this first.
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import nextConfig from '../next.config.js'

const sourceDir = fileURLToPath(new URL('../public/work', import.meta.url))
const outputDir = path.join(sourceDir, 'sized')
const { imageSizes, deviceSizes } = nextConfig().images
const widths = [...imageSizes, ...deviceSizes]

const sources = (await readdir(sourceDir)).filter((name) => /\.(png|jpe?g)$/.test(name))
await mkdir(outputDir, { recursive: true })

let made = 0
for (const name of sources) {
  const source = path.join(sourceDir, name)
  const { mtimeMs: changed } = await stat(source)
  for (const width of widths) {
    const output = path.join(outputDir, `${path.parse(name).name}-${width}.webp`)
    const existing = await stat(output).catch(() => null)
    // Skip copies that are newer than their screenshot.
    if (existing && existing.mtimeMs >= changed) continue
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(output)
    made += 1
  }
}

console.log(made ? `Made ${made} image sizes in public/work/sized` : 'Image sizes are up to date')
