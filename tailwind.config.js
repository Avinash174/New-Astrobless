/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1020",
        secondary: "#131A2E",
        gold: {
          DEFAULT: "#D4A017",
          light: "#E5B028",
          dark: "#B38600",
        },
        accent: "#F59E0B",
        "gray-text": "#9CA3AF",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(to right, #D4A017, #F59E0B)',
        'mystic-gradient': 'radial-gradient(circle at top center, #131A2E 0%, #0B1020 100%)',
      },
    },
  },
  plugins: [],
}
