/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0907',
        graphite: '#17120e',
        panel: '#211a14',
        mist: '#c9bca8',
        sand: '#ead7b0',
        brass: '#c89555',
        jade: '#d7a15f'
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0,0,0,.28)',
        glow: '0 0 70px rgba(215,161,95,.16)'
      }
    },
  },
  plugins: [],
}
