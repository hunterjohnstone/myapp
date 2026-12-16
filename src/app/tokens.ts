// Single source for the palette. Tailwind reads it, so `bg-tram`, `text-ink`
// and friends always match these values.
export const colors = {
  salt: '#F2F4EE', // page base
  ink: '#12211B', // near-black: text, primary buttons, step cards
  tram: '#00613F', // green. Text on it: salt or wattle
  wattle: '#FFCE2E', // yellow. Text on it: ink
  galah: '#FF9EBB', // pink. Text on it: ink
  jacaranda: '#6B4EF0', // violet. Text on it: white
} as const
