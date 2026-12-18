/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Merriweather', 'Georgia', 'serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        primary: {
          50: '#faf8f3',
          100: '#f5f1e8',
          200: '#ede5d9',
          300: '#e0d5c7',
          400: '#d1c1b0',
          500: '#c7b59d',
          600: '#a9946d',
          700: '#8b7355',
          800: '#5a4f3a',
          900: '#3a3229',
        },
        accent: {
          50: '#fef7f0',
          400: '#d4a574',
          600: '#b8860b',
          700: '#8b6914',
        },
        dark: {
          900: '#0f0f0f',
          800: '#1a1a1a',
          700: '#2a2a2a',
        }
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '12px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.1)',
        'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
