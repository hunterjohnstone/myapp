import type { CSSProperties } from 'react'

// The site's illustration kit. Everything is drawn from the two shapes in the
// binary portrait: a ring (0) and a bar (1). All decorative. Each drawing loops
// while its `data-live` parent is on screen; see the Motion rules in globals.css.

type Props = { className?: string }

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

/** A browser window whose page reads 0110, then flips to 1001. */
export function WebAppGraphic({ className }: Props) {
  const bits = [
    { x: 92, bit: 0, fill: 'fill-jacaranda', stroke: 'stroke-jacaranda' },
    { x: 217, bit: 1, fill: 'fill-galah', stroke: 'stroke-galah' },
    { x: 342, bit: 1, fill: 'fill-wattle', stroke: 'stroke-wattle' },
    { x: 467, bit: 0, fill: 'fill-ink', stroke: 'stroke-ink' },
  ]
  return (
    <svg viewBox="0 0 560 250" className={className} aria-hidden="true">
      <rect width="560" height="300" rx="28" className="fill-white" />
      <circle cx="38" cy="36" r="10" className="fill-galah" />
      <circle cx="68" cy="36" r="10" className="fill-wattle" />
      <circle cx="98" cy="36" r="10" className="fill-tram" />
      <rect x="132" y="24" width="396" height="24" rx="12" className="fill-salt" />
      {bits.map(({ x, bit, fill, stroke }, index) => (
        <g key={x}>
          <circle
            cx={x}
            cy="156"
            r="46"
            strokeWidth="30"
            className={`fill-none ${stroke} ${bit === 0 ? 'bit-first' : 'bit-second'}`}
            style={delay(index * 140)}
          />
          <rect
            x={x - 21}
            y="95"
            width="42"
            height="122"
            rx="21"
            className={`${fill} ${bit === 1 ? 'bit-first' : 'bit-second'}`}
            style={delay(index * 140)}
          />
        </g>
      ))}
    </svg>
  )
}

/** Three switches. The last one keeps getting turned on. */
export function ToolsGraphic({ className }: Props) {
  return (
    <svg viewBox="0 0 320 244" className={className} aria-hidden="true">
      {[152, 104, 128].map((width, row) => (
        <g key={width} transform={`translate(0 ${row * 86})`}>
          <rect width="144" height="72" rx="36" className="fill-ink" />
          <circle
            cx={row === 2 ? 36 : 108}
            cy="36"
            r="24"
            className={row === 2 ? 'switch-knob fill-galah' : 'fill-wattle'}
          />
          <rect x="168" y="24" width={width} height="24" rx="12" className="fill-ink" />
        </g>
      ))}
    </svg>
  )
}

/** A staff portal: a menu, then rows of people (0) and stock (1). Still. */
export function PortalGraphic({ className }: Props) {
  const rows = [
    { person: 'fill-galah', name: 120, stock: 5 },
    { person: 'fill-wattle', name: 88, stock: 3 },
    { person: 'fill-tram', name: 104, stock: 6 },
  ]
  return (
    <svg viewBox="0 0 424 200" className={className} aria-hidden="true">
      <path d="M60 28h304a24 24 0 0 1 24 24v148H36V52a24 24 0 0 1 24-24Z" className="fill-white" />
      <path d="M60 28h44v172H36V52a24 24 0 0 1 24-24Z" className="fill-ink" />
      {[56, 84, 112].map((y, index) => (
        <circle key={y} cx="70" cy={y} r="8" className={index === 0 ? 'fill-wattle' : 'fill-salt'} />
      ))}
      {rows.map((row, index) => (
        <g key={row.person} transform={`translate(124 ${48 + index * 48})`}>
          <circle cx="16" cy="16" r="16" className={row.person} />
          <rect x="44" y="10" width={row.name} height="12" rx="6" className="fill-ink" />
          {Array.from({ length: row.stock }, (_, bar) => (
            <rect
              key={bar}
              x={240 - bar * 12}
              width="7"
              height="32"
              rx="3.5"
              className="fill-jacaranda"
            />
          ))}
        </g>
      ))}
    </svg>
  )
}

/** Zeros go in, ones come out. */
export function AutomationGraphic({ className }: Props) {
  return (
    <svg viewBox="0 0 420 180" className={className} aria-hidden="true">
      <rect y="82" width="420" height="16" className="fill-ink" />
      {/* Both belts repeat every 78 units, so the loop has no visible seam. */}
      <g className="belt">
        {[-44, 34, 112].map((x) => (
          <circle key={x} cx={x} cy="90" r="24" strokeWidth="16" className="fill-galah stroke-ink" />
        ))}
      </g>
      <g className="belt">
        {[180, 258, 336, 414].map((x) => (
          <rect key={x} x={x} y="46" width="28" height="88" rx="14" className="fill-white" />
        ))}
      </g>
      <rect x="160" y="16" width="132" height="148" rx="36" className="fill-ink" />
      <circle cx="206" cy="90" r="12" className="blink fill-wattle" />
      <circle cx="246" cy="90" r="12" className="blink fill-wattle" />
    </svg>
  )
}

/** A status line of ones. The single zero gets picked up and fixed. */
export function SupportGraphic({ className }: Props) {
  return (
    <svg viewBox="0 0 564 120" className={className} aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) =>
        index === 11 ? (
          <rect
            key={index}
            x={index * 32}
            y="100"
            width="20"
            height="20"
            rx="10"
            className="repair fill-galah"
          />
        ) : (
          <rect
            key={index}
            x={index * 32}
            width="20"
            height="120"
            rx="10"
            className="ripple fill-wattle"
            style={delay(index * 90)}
          />
        ),
      )}
    </svg>
  )
}
