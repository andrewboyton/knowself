/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("../../packages/ui/tailwind-preset.cjs")],
  content: ["./index.html", "./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Website only: the pitch deck's typeface and palette (DRAFT_Self_pitch_v23).
      fontFamily: {
        sans: ['"Helvetica Neue"', "Helvetica", "Inter", "Arial", "sans-serif"],
        wordmark: ["Objective", "Outfit", "system-ui", "sans-serif"],
      },
      colors: {
        night: { DEFAULT: "#050912", card: "#1e222a" },
        "grey-text": "#58595b",
        caption: "#6d6e71",
      },
      backgroundImage: {
        "deck-gradient": "linear-gradient(45deg, #ef3b54 0%, #ec5a9b 100%)",
      },
    },
  },
};
