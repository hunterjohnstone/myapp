import Image from 'next/image'

type Props = {
  /** Named after the palette colour that dominates it. */
  name: 'galah' | 'jacaranda' | 'tram' | 'wattle'
}

/** Liquid-colour background. Drifts slowly while its `data-live` parent is on screen. */
export function Wash({ name }: Props) {
  return (
    <Image
      src={`/washes/${name}.webp`}
      alt=""
      fill
      // Already 10-20KB WebP; re-encoding would only add banding.
      unoptimized
      className="wash -z-10 object-cover"
    />
  )
}
