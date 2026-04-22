/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#15803d',
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        'maroon-light': '#22c55e',
        'maroon-dark': '#166534',
        gold: '#eab308',
        'gold-light': '#facc15',
        'gold-dark': '#ca8a04',
        'brand-green': '#15803d',
        'brand-yellow': '#eab308',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'none': '0',
        'sm': '4px',
        DEFAULT: '4px',
        'md': '4px',
        'lg': '4px',
        'xl': '4px',
        '2xl': '4px',
        '3xl': '4px',
        'full': '9999px',
      },
      backgroundImage: {
        'green-gradient': 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)',
        'yellow-gradient': 'linear-gradient(135deg, #eab308 0%, #facc15 100%)',
        'maroon-gradient': 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)',
        'gold-gradient': 'linear-gradient(135deg, #eab308 0%, #facc15 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease forwards',
        'slide-up': 'slideUp 0.8s ease forwards',
        'slide-down': 'slideDown 0.5s ease forwards',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-yellow': 'pulseYellow 2s infinite',
        'counter': 'counter 2s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(60px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: 0, transform: 'translateY(-20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulseYellow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(234, 179, 8, 0.4)' },
          '50%': { boxShadow: '0 0 0 15px rgba(234, 179, 8, 0)' },
        },
      },
      boxShadow: {
        'maroon': '0 4px 20px rgba(21, 128, 61, 0.2)',
        'yellow': '0 2px 10px rgba(234, 179, 8, 0.15)',
        'green': '0 2px 10px rgba(22, 163, 74, 0.15)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
