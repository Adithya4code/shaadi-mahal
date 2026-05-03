import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      // Note: brand colors are defined as CSS variables in globals.css
      // Use var(--token) references, NOT Tailwind color classes for brand colors
    },
  },
} satisfies Config
