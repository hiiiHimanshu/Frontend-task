/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0F172A',
        mint: {
          500: '#34D399',
          600: '#059669',
        },
        sand: '#F3F4F6',
        ink: '#111827',
      },
    },
  },
  plugins: [],
}
