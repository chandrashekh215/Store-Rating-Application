/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F4EE',
        paper: '#FFFFFF',
        ink: '#18181B',
        'warm-slate': '#64635E',
        forest: {
          DEFAULT: '#1E3B2B',
          hover: '#162C20',
          light: '#EAF2EB',
        },
        harvest: {
          DEFAULT: '#D97706',
          light: '#FEF3C7',
        },
        'taupe-border': '#E2DDD5',
      },
      fontFamily: {
        sans: ['Public Sans', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
