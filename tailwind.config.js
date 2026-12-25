/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ekcel: {
          blue: '#003f9d',
          'blue-dark': '#002c6e',
          'blue-deep': '#061936',
          'blue-light': '#4a80ec',
          gold: '#fbdb31',
          'gold-soft': '#f5e16b',
          'gold-dark': '#d4b413',
          ink: '#121826',
          muted: '#526074',
          paper: '#faf9f6',
          surface: '#f2f4f8',
          line: '#e2e6ee',
        },
      },
      fontFamily: {
        display: ['"Montserrat"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(0, 44, 110, 0.14)',
        'editorial-lg': '0 40px 80px -30px rgba(6, 25, 54, 0.22)',
      },
    },
  },
  plugins: [],
};
