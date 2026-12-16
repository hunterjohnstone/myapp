import BinaryPortrait from './BinaryPortrait'

/** The tilted card with the binary face. Fills a `relative` parent's width. */
export function MemberCard() {
  return (
    <div className="card-enter" data-live>
      {/* A 0 and a 1 tucked behind the card. */}
      <span
        aria-hidden="true"
        className="drift absolute -left-9 bottom-10 h-28 w-28 rounded-full border-[1.75rem] border-galah"
      />
      <span
        aria-hidden="true"
        className="swing absolute -right-2 -top-6 h-40 w-12 rotate-[24deg] rounded-full bg-jacaranda"
      />
      <div className="sway relative rotate-[4deg]">
        <div className="overflow-hidden rounded-card bg-tram p-6 transition-transform duration-500 ease-out hover:-rotate-3">
          {/* Wider than the card: the photo has empty space around the face. */}
          <BinaryPortrait className="binary-portrait -mx-14 -mb-6 -mt-20 text-wattle" />
          <p className="relative font-display text-2xl leading-none tracking-tight text-salt">
            Hunter Johnstone
          </p>
        </div>
      </div>
    </div>
  )
}
