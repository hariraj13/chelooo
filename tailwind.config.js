/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FFF9F5',
          100: '#FFE4EF',
          200: '#FFC1D6',
          300: '#FCA9C4',
          400: '#F48FB1',
          500: '#EC6D9B',
          600: '#D14E7F',
          700: '#A93A63',
          800: '#7C2B49',
          900: '#75445B',
        },
        lavender: {
          100: '#F3EEFC',
          200: '#E9DDFB',
          300: '#D9C7F5',
          400: '#C3A9ED',
        },
        cream: '#FFF9F5',
        ink: '#75445B',
      },
      fontFamily: {
        body: ['Poppins', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(212, 100, 150, 0.35)',
        card: '0 20px 50px -20px rgba(124, 43, 73, 0.35)',
        glow: '0 0 40px rgba(244, 143, 177, 0.55)',
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-120px) scale(1.35)', opacity: '0' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(-6px) rotate(-4deg)' },
          '50%': { transform: 'translateX(6px) rotate(4deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        drift: {
          '0%': { transform: 'translateX(-15vw)' },
          '100%': { transform: 'translateX(115vw)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 24px rgba(244,143,177,0.6)' },
          '50%': { boxShadow: '0 0 54px rgba(244,143,177,0.95)' },
        },
      },
      animation: {
        floatUp: 'floatUp 2.4s ease-out forwards',
        sway: 'sway 5s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        drift: 'drift 55s linear infinite',
        bob: 'bob 3.2s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
