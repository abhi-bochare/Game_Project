/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fefdf0',
          100: '#fef7cd',
          200: '#feec9b',
          300: '#fdd758',
          400: '#fcc02f',
          500: '#fb9f07',
          600: '#e58003',
          700: '#bd5f06',
          800: '#9a4a0c',
          900: '#7c3d0d',
        },
        gold: {
          50: '#fefcf0',
          100: '#fef7d7',
          200: '#feecae',
          300: '#fddb7a',
          400: '#fcc444',
          500: '#faac1f',
          600: '#e6920f',
          700: '#bf7610',
          800: '#9b5d14',
          900: '#7d4c14',
        }
      },
      fontFamily: {
        'devanagari': ['Noto Sans Devanagari', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'indian-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF9933' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
};