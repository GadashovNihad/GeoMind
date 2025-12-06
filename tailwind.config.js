/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sentiment: {
          'red-dark': 'rgb(153, 27, 27)',
          'red-light': 'rgb(220, 38, 38)',
          'gray-dark': 'rgb(107, 114, 128)',
          'gray-light': 'rgb(156, 163, 175)',
          'green-dark': 'rgb(21, 128, 61)',
          'green-light': 'rgb(34, 197, 94)',
        },
      },
    },
  },
  plugins: [],
}
