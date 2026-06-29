/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6b21a8',
          dark:    '#4c1d95',
          mid:     '#7c3aed',
          light:   '#f3eeff',
        },
        accent: {
          DEFAULT: '#f59e0b',
          light:   '#fffbeb',
          dark:    '#b45309',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'scroll-left': 'scrollLeft var(--scroll-duration, 35s) linear infinite',
      },
      keyframes: {
        scrollLeft: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
