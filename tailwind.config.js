/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F5',
        charcoal: '#1C1C1A',
        gold: {
          DEFAULT: '#C9A96E',
        },
        sage: '#4A5C4E',
        blush: '#F0E6E0',
        pureWhite: '#FFFFFF',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Outfit"', 'sans-serif'],
      },
      lineHeight: {
        loose: '2.0',
      },
      letterSpacing: {
        'tight-large': '-0.03em',
        'tight-mid': '-0.02em',
        'widest-small': '0.2em',
        'wider-small': '0.15em',
        'wide-small': '0.12em',
        'wide-base': '0.1em',
      },
    },
  },
  plugins: [],
}
