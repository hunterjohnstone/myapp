'use client'

/**
 * Points next/image at the copies scripts/images.mjs makes of each project
 * screenshot: /work/name.png at 640 wide is /work/sized/name-640.webp.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const screenshot = /^\/work\/([^/]+)\.(?:png|jpe?g)$/.exec(src)
  return screenshot ? `/work/sized/${screenshot[1]}-${width}.webp` : src
}
