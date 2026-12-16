import type { Config } from 'tailwindcss'
import { colors } from './src/app/tokens'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        // `font-display`: headings and other large type.
        display: '600',
      },
      borderRadius: {
        card: '2rem',
        'card-sm': '1.5rem',
        inner: '1.25rem',
      },
      maxWidth: {
        // 70rem of content plus the side padding in `.page-frame`.
        page: '77rem',
      },
    },
  },
  plugins: [],
}
export default config
