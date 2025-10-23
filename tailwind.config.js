/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    // Tambahkan path ke semua file yang berisi class Tailwind
    './src/**/*.{js,ts,jsx,tsx,html}', 
    './index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        title: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}