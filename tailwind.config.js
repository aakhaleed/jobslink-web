/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          50: '#E1F5EE',
          100: '#9FE1CB',
          500: '#1D9E75',
          600: '#0F6E56',
          700: '#085041',
        },
        amber: {
          50: '#FAEEDA',
          100: '#FAC775',
          500: '#EF9F27',
          600: '#BA7517',
        }
      }
    },
  },
  plugins: [],
}