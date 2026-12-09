/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './404.html'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Inter"', 'sans-serif'],
        display: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        obsidian: '#090A0F',
        platinum: '#E2E8F0',
        mint: {
          400: '#34D399',
          500: '#10B981',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
        }
      },
      animation: {
        'spatial-enter': 'spatialEnter 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        spatialEnter: {
          '0%': {
            opacity: '0',
            transform: 'translateY(14px) scale(0.988)',
            filter: 'blur(5px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0) scale(1)',
            filter: 'blur(0)',
          },
        },
      },
    },
  },
  plugins: [],
}