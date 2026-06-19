/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
        },
        accent: {
          blue: '#38BDF8',
          green: '#22C55E',
        },
        text: {
          light: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      animation: {
        'swing-1': 'swing 3s ease-in-out infinite',
        'swing-2': 'swing 3.5s ease-in-out infinite 0.2s',
        'swing-3': 'swing 2.8s ease-in-out infinite 0.5s',
        'swing-4': 'swing 3.2s ease-in-out infinite 0.7s',
        'swing-5': 'swing 3.6s ease-in-out infinite 0.3s',
        'swing-6': 'swing 2.9s ease-in-out infinite 0.6s',
        'swing-7': 'swing 3.3s ease-in-out infinite 0.4s',
        'swing-8': 'swing 3.1s ease-in-out infinite 0.8s',
        'swing-9': 'swing 3.4s ease-in-out infinite 0.1s',
        'swing-10': 'swing 2.7s ease-in-out infinite 0.9s',
      },
      keyframes: {
        swing: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        }
      }
    },
  },
  plugins: [],
}