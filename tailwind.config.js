/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07090d',
        graphite: '#10141b',
        panel: '#151a23',
        mist: '#aeb8c8',
        sand: '#d9c49a',
        brass: '#c89b5c',
        jade: '#69d8ca'
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0,0,0,.28)',
        glow: '0 0 70px rgba(105,216,202,.14)'
      }
    },
  },
  plugins: [],
}
