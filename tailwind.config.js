/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#102F2B',
        leaf: '#65B875',
        mint: '#CBE8D1',
        sky: '#77B9D4',
        paper: '#F3F5EF',
        copper: '#C47A45'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif']
      }
    }
  },
  plugins: []
}