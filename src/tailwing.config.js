/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        secondary: {
          50:  '#FAF5FF',
          100: '#F3E8FF',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
      },
      animation: {
        'fade-in':      'fadeIn 0.3s ease forwards',
        'slide-in':     'slideIn 0.35s ease forwards',
        'counter':      'counter 1s ease forwards',
        'pulse-soft':   'pulseSoft 2s infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn:   { from: { opacity: '0', transform: 'translateX(16px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.6' } },
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)',
        'card-hover': '0 8px 24px rgba(0,0,0,.08)',
        'sidebar': '2px 0 12px rgba(0,0,0,.06)',
        'navbar':  '0 1px 0 #E2E8F0, 0 2px 8px rgba(0,0,0,.04)',
      },
      borderRadius: {
        'xl2': '14px',
        'xl3': '18px',
      }
    },
  },
  plugins: [],
};