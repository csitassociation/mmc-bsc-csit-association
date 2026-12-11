/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,mdx}'],
  theme: {
    extend: {
      // Tailwind 3.3 lacks these steps; they are used as /15 and /65 modifiers.
      opacity: { 15: '0.15', 65: '0.65' },
      colors: {
        ink: '#0B3D1A',
        leaf: '#06721C',
        paper: '#E4E6E0',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        pixel: ['"Pixelify Sans"', 'ui-monospace', 'monospace'],
        hand: ['var(--font-hand)', 'cursive'],
        samarkan: ['Samarkan', 'var(--font-serif)', 'serif'],
      },
    },
  },
  plugins: [],
}
