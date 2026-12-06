/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { forest: '#173b32', leaf: '#2f705b', cream: '#f7f6f0', ink: '#17251f', muted: '#718078' },
    fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Playfair Display', 'serif'] },
    boxShadow: { soft: '0 12px 35px rgba(23,59,50,.08)' }
  }},
  plugins: []
};
