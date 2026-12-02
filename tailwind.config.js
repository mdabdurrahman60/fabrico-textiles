export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: { DEFAULT: '#650E2C', dark: '#4A0A20' },
        gold: { DEFAULT: '#C49B28', light: '#E3C770' },
        cream: '#F8F6F1',
        charcoal: '#252321',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
