export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        skySoft: "#b2e0f3",
        skyLight: "#c6e9f4",
        pinkSoft: "#ffc2ca",
        offWhite: "#faf8f7",
        brownDark: "#4b1d16",
      },
      borderRadius: {
        fancy: "2.5rem", // custom fancy radius
      },
    },
  },
  plugins: [],
};
