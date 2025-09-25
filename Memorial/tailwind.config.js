/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f4f7fb",
          100: "#e9eff6",
          200: "#c8d9ea",
          300: "#a6c3de",
          400: "#6f9fc8",
          500: "#3a7bb2",
          600: "#2f6290",
          700: "#234a6d",
          800: "#18324a",
          900: "#0c1a27",
        },
      },
    },
  },
  plugins: [],
};

