/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1a1410",
        bark: {
          50: "#faf6f2",
          100: "#f5ede4",
          200: "#e8d8c4",
          300: "#d4b894",
          400: "#b8895a",
          500: "#9a6438",
          600: "#7c4e2a",
          700: "#5e3a20",
          800: "#3a2a1c",
          900: "#2a1d14",
        },
        moss: {
          500: "#5a6b4a",
          600: "#475539",
        },
        clay: {
          400: "#c9a98a",
          500: "#b08866",
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
