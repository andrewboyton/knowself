/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("../../packages/ui/tailwind-preset.cjs")],
  content: ["./index.html", "./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Website only: the pitch deck's typeface and palette (DRAFT_Self_pitch_v23).
      fontFamily: {
        // Deck: Helvetica Neue (Light, Roman, Medium, Bold, Italic). Inter is the web equivalent where Helvetica Neue isn't installed.
        sans: ['"Helvetica Neue"', "Helvetica", "Inter", "Arial", "sans-serif"],
        // The deck sets the "Self" wordmark in Arial Rounded MT Bold; Nunito ExtraBold is the closest web equivalent.
        wordmark: ['"Arial Rounded MT Bold"', '"Arial Rounded MT"', "Nunito", "system-ui", "sans-serif"],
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
