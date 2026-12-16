import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Same colors as the app and its App Store images.
      colors: {
        primary: '#0F5C46',
        night: '#0B0F0E',
        ink: '#14171A',
        soft: '#4C5651',
        canvas: '#EEF2EF',
        line: '#D9E0DB',
        mint: '#CDE6D8',
        apricot: '#E8B48C',
        sky: '#A5BFF0',
        rose: '#E8AFC8',
      },
      fontFamily: { sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [forms],
}
