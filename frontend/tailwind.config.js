/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          light: "#FFEFE8",   // peach background
          DEFAULT: "#A94F42", // main accent (buttons/navbar)
          dark: "#6B2E26",    // deep text/border
          pink: "#FFD3C4",    // highlight
          offwhite: "#FFF9F6" // cards/sections
        },
      },
    },
  },
  plugins: [],
};

