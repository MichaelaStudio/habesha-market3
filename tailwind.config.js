/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#FBF6EE',
          100: '#F7F1E8',
          200: '#EDE0CC',
          300: '#D4B896',
          400: '#C49A6C',
          500: '#8B5E3C',
          600: '#4D2C1B',
          700: '#26160E',
          800: '#1A0F0A',
          900: '#140B07',
        },
        gold: {
          300: '#F3D179',
          400: '#E8C158',
          500: '#E0B44C',
          600: '#C99A30',
          700: '#A67B20',
        },
        navy: {
          400: '#3D5AAE',
          500: '#2A3F8F',
          600: '#1B2A6B',
          700: '#111E52',
          800: '#0D1740',
          900: '#080F2A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      animation: {
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-left':  'slideInLeft 0.3s ease-out',
        'fade-in':        'fadeIn 0.3s ease-out',
        'bounce-in':      'bounceIn 0.4s ease-out',
        'toast-in':       'toastIn 0.3s ease-out',
      },
      keyframes: {
        slideInRight: {
          '0%':   { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',    opacity: '1' },
        },
        slideInLeft: {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',      opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceIn: {
          '0%':   { opacity: '0', transform: 'scale(0.8)' },
          '70%':  { transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        toastIn: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
