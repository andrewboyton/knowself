/**
 * Knowself / Self design tokens as a Tailwind preset.
 * Source: Ensos_Homepage_layout_template_v1, App_layout_template_v1,
 * icons_layout_template_v2, PIN_enter_template (see claude/app-design-spec-and-user-journeys.md).
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#ee3550", // primary red: buttons, "+", active states, selected outlines
          ink: "#c81a36", // accessible red for small text/links on white
          pink: "#ed2a7b",
        },
        app: {
          pink: "#ed2a7b", // Flag
          orange: "#f47f22", // Spot
          yellow: "#fcb619", // Maternity leave
          teal: "#60c5bd", // Self Health ring
          sky: "#1aa8e0", // Events, Maternity return
          blue: "#0076bd", // Whistle
          green: "#2f9e48", // Return
        },
        grey: {
          light: "#f1f1f2", // header, menu, frame lines, spacer rows
          mid: "#bbbdc0", // disabled buttons, outlines, info icons
          dark: "#939597", // menu icons (never body text)
          pin: "#58585b",
          frame: "#e6e7e8", // icon frame
        },
        ink: {
          DEFAULT: "#1d1d1f",
          soft: "#6b6c6e",
          icon: "#231f20",
        },
      },
      fontFamily: {
        sans: ["Objective", "Outfit", "system-ui", "sans-serif"],
      },
      spacing: {
        // A = 6% of display width (clamped). Use e.g. p-a, h-a2, gap-a05
        a: "var(--a)",
        a05: "calc(var(--a) * 0.5)",
        a075: "calc(var(--a) * 0.75)",
        a15: "calc(var(--a) * 1.5)",
        a2: "calc(var(--a) * 2)",
        a3: "calc(var(--a) * 3)",
        a4: "calc(var(--a) * 4)",
        a55: "calc(var(--a) * 5.5)",
        a6: "calc(var(--a) * 6)",
      },
      backgroundImage: {
        "self-gradient": "linear-gradient(135deg, #ee3550 0%, #ed2a7b 100%)",
      },
      maxWidth: {
        phone: "30rem",
      },
    },
  },
};
