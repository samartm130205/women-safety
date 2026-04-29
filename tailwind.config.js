/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emergency: {
          red: '#DC2626',
          dark: '#1F2937',
          light: '#F3F4F6'
        }
      }
    },
  },
  plugins: [],
}
