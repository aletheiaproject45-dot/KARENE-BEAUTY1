import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette from Karene Beauty identity
        karene: {
          copper: '#C88F6A',
          'copper-light': '#D4A77D',
          'copper-dark': '#A6734F',
          black: '#1B1B1B',
          beige: '#E7D6C4',
          'beige-light': '#F7EDE6',
          cream: '#FFF8F3',
          rose: '#F5E6E0',
        },
        // Functional colors mapped to brand
        brand: {
          50: '#FFF8F3',
          100: '#F7EDE6',
          200: '#F5E6E0',
          300: '#E7D6C4',
          400: '#D4A77D',
          500: '#C88F6A',
          600: '#A6734F',
          700: '#8B5E3C',
          800: '#1B1B1B',
          900: '#0F0F0F',
        },
        accent: {
          50: '#FFF8F3',
          100: '#F7EDE6',
          200: '#E7D6C4',
          300: '#D4A77D',
          400: '#C88F6A',
          500: '#A6734F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        script: ['Dancing Script', 'cursive'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(200, 143, 106, 0.15)',
        'card': '0 2px 12px rgba(27, 27, 27, 0.06)',
        'elevated': '0 8px 30px rgba(27, 27, 27, 0.08)',
      }
    },
  },
  plugins: [],
} satisfies Config
