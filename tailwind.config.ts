import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f6f3',
          100: '#e8e5dd',
          200: '#d4cec0',
          300: '#b9b09c',
          400: '#9d917a',
          500: '#857862',
          600: '#6b5f4d',
          700: '#574d40',
          800: '#4a4238',
          900: '#413a32',
        },
        accent: {
          gold: '#b8a066',
          bronze: '#a08050',
        },
        earth: {
          olive: '#5c5a45',
          sage: '#8b9a7d',
          sand: '#d4c5a9',
          cream: '#f5f2eb',
        }
      },
      fontFamily: {
        serif: ['"Noto Serif JP"', '"Yu Mincho"', '"游明朝"', 'serif'],
        sans: ['"Noto Sans JP"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
