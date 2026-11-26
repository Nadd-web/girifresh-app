/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#1E6B38',
          greenDark: '#16522A',
          greenLight: '#E8F3EC',
          coral: '#F26D5B',
          coralDark: '#D95645',
          coralLight: '#FDECE9',
          cream: '#FBF9F5',
          creamDark: '#F2EFE9',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(30, 107, 56, 0.12)',
        'coral': '0 10px 25px -5px rgba(242, 109, 91, 0.35)',
      }
    },
  },
  plugins: [],
}
