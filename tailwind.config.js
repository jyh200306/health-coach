/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1B6AE4",
        "primary-dark": "#1456C0",
        "primary-light": "#EBF2FD",
      },
      fontSize: {
        base: ["18px", "1.6"],
        lg: ["20px", "1.5"],
        xl: ["22px", "1.4"],
        "2xl": ["26px", "1.3"],
        "3xl": ["30px", "1.2"],
      },
    },
  },
  plugins: [],
};

