/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e8eef7",
          100: "#c5d5eb",
          200: "#9eb9de",
          300: "#779dd0",
          400: "#5987c6",
          500: "#1e3a5f",
          600: "#1a3354",
          700: "#152b47",
          800: "#11233a",
          900: "#0c1a2d",
        },
        navy: {
          50: "#e8eef7",
          100: "#c5d5eb",
          200: "#9eb9de",
          300: "#779dd0",
          400: "#1e4d8c",
          500: "#1e3a5f",
          600: "#1a3354",
          700: "#152b47",
          800: "#11233a",
          900: "#0c1a2d",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "Segoe UI",
          "Tahoma",
          "Geneva",
          "Verdana",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
