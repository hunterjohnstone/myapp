/**
 * An empty marker at the very top of a page.
 *
 * After a move to another page, Next.js scrolls to the first thing the new
 * page file draws. The pages here are drawn by their layouts instead (see
 * InLanguage.tsx), so each page file draws this to give that scroll a target.
 * Without it, opening /projects from halfway down the home page would stay
 * halfway down.
 */
export function PageTop() {
  return <div aria-hidden="true" />
}
