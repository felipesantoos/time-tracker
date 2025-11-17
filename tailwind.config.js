/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        toggl: {
          red: '#E57373',
          dark: '#424242',
          bg: '#FAFAFA',
          card: '#FFFFFF',
          purple: '#9C27B0',
          green: '#66BB6A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

