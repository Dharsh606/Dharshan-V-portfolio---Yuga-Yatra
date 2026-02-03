/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#06070a',
          900: '#0b0d12',
          850: '#0f121a',
          800: '#141824',
          700: '#1c2233',
        },
        champagne: {
          50: '#fff9ee',
          100: '#fff0d6',
          200: '#ffe2ae',
          300: '#f4cf84',
          400: '#deb467',
          500: '#b68f45',
          600: '#8e6d33',
        },
        tealglow: {
          50: '#e9fffb',
          100: '#c7fff3',
          200: '#8efae7',
          300: '#4ae8d2',
          400: '#18c8b4',
          500: '#0a9f90',
          600: '#06766b',
        },
      },
      boxShadow: {
        'lift-sm': '0 10px 30px rgba(0,0,0,0.45)',
        lift: '0 18px 60px rgba(0,0,0,0.55)',
        'inner-soft': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'radial-soft':
          'radial-gradient(900px circle at 10% 5%, rgba(222,180,103,0.10), transparent 60%), radial-gradient(900px circle at 90% 12%, rgba(24,200,180,0.09), transparent 60%), radial-gradient(1200px circle at 50% 110%, rgba(255,255,255,0.04), transparent 55%)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        'shine-sweep': {
          '0%': { transform: 'translateX(-60%)' },
          '100%': { transform: 'translateX(160%)' },
        },
      },
      animation: {
        'float-slow': 'float-slow 10s ease-in-out infinite',
        'shine-sweep': 'shine-sweep 1.2s ease-out',
      },
    },
  },
  plugins: [],
}

