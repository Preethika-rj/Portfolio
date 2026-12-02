
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          300: '#BEF264',
          400: '#A3E635',
          500: '#84CC16',
          600: '#65A30D',
        },
        surface: {
          950: '#080B18',
          900: '#0D1225',
          800: '#141B32',
          700: '#1C2742',
          600: '#293653',
        },
      },
    },
  },
  plugins: [],
}
