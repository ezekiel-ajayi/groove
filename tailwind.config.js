/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121211",
        paper: "#F3EEE4",
        stone: "#948D7E",
        line: "#34322D",
        surface: {
          DEFAULT: "#1B1A18",
          2: "#242220",
        },
        amber: {
          DEFAULT: "#C9773F",
          light: "#E3A874",
        },
      },
      fontFamily: {
        serif: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        spin_slow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        bump: {
          "0%": { transform: "scale(1)" },
          "35%": { transform: "scale(1.35)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        spin_slow: "spin_slow 9s linear infinite",
        bump: "bump 0.35s ease",
      },
    },
  },
  plugins: [],
};
