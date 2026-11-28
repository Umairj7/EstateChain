/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'avax-red': '#E84142',
        'avax-red-dark': '#C13031',
        'charcoal': {
          900: '#1a1a1a',
          800: '#242424',
          700: '#2d2d2d',
          600: '#363636',
        },
        'verify-green': '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
