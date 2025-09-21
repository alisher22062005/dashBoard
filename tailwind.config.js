/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        skyCustom: "#26C0E2",
      },
      screens: {
        r1100: "1099px",
        r1300: "1300px",
      },
    },
  },
  plugins: [],
};
