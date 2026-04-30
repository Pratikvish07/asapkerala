/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#165C3F',
          dark: '#0F3D29',
          50: '#E8F5EE',
          100: '#C8E6D5',
          200: '#A3D4B8',
          300: '#6EBF96',
          400: '#3D9E6F',
          500: '#165C3F',
          600: '#114D34',
          700: '#0F3D29',
          800: '#0A2E1F',
          900: '#061F14',
        },
        gold: {
          DEFAULT: '#C8A456',
          dark: '#A68A45',
          50: '#FDF8ED',
          100: '#F5EBCE',
          200: '#EDD9A8',
          300: '#E0C07A',
          400: '#C8A456',
          500: '#A68A45',
          600: '#8A733A',
          700: '#6E5C2E',
        },
        accent: {
          DEFAULT: '#E65100',
          dark: '#BF4300',
          50: '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#E65100',
          600: '#BF4300',
        },
        surface: '#F8F9FA',
        slate: {
          900: '#0F172A',
        },
        grayBorder: '#E2E8F0',
      },
      fontFamily: {
        'inter': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'premium-hover': '0 10px 25px rgba(0,0,0,0.1)',
        'card': '0 4px 12px rgba(22, 92, 63, 0.08)',
        'card-hover': '0 8px 24px rgba(22, 92, 63, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
