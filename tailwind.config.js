/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        editorial: {
          black: '#050505',
          card: '#111111',
          elevated: '#0a0a0a',
          amber: '#F5A623',
          'amber-dim': 'rgba(245, 166, 35, 0.15)',
          offwhite: '#F0EDE6',
          muted: '#8a8a8a',
          dim: '#555555',
          border: 'rgba(255, 255, 255, 0.06)',
        },
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"DM Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}