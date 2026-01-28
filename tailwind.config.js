/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#137fec',
        'background-light': '#f6f7f8',
        'background-dark': '#101922',
        'accent-red': '#ef4444',
        'accent-orange': '#f97316',
        brand: {
          blue: '#2563eb',
          light: '#e5f0ff',
          dark: '#1d4ed8',
        },
      },
    },
  },
  plugins: [],
}
