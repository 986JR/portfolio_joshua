export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Manrope", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#080a12",
        panel: "#111521",
        panelSoft: "#171b29",
        line: "#242a3a",
        text: "#f6f7fb",
        muted: "#9aa3b2",
        accent: "#7c6af0",
        accentSoft: "#b8afff",
        success: "#38d39f"
      },
      boxShadow: {
        neo: "12px 12px 28px rgba(0,0,0,.42), -10px -10px 24px rgba(255,255,255,.035)",
        neoInset: "inset 8px 8px 18px rgba(0,0,0,.38), inset -8px -8px 18px rgba(255,255,255,.035)",
        glow: "0 0 42px rgba(124,106,240,.28)"
      }
    }
  },
  plugins: []
};