/** @type {import('tailwindcss').Config} */
export default {
  content: ["./public/**/*.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  darkMode: "selector",
  theme: {
    extend: {
      transitionDuration: {
        2000: "2000ms",
      },
      fontFamily: {
        sc: ["Spectral", "serif"],
        sSC: ["Spectral SC", "serif"],
        inter: ["Inter", "sans-serif"],
      },

      colors: {
        "custom-red": "#ad282a",
        "custom-gray": "#525052",
        "custom-black": "#252525",
      },
      screens: {
        mg: "1150px",
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant("acc-medium", ".acc-medium &");
      addVariant("acc-large", ".acc-large &");
      addVariant("col-black_white", ".col-black_white &");
      addVariant("col-white_black", ".col-white_black &");
      addVariant("img-off", ".img-off &");
    },
  ],
};
