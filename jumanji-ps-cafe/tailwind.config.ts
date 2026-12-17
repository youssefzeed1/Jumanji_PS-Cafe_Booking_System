import type { Config } from "tailwindcss";

// Jumanji PS & Cafe — design tokens
// Palette derived from the brand mark: dark blue disc, red→yellow
// gradient wordmark, white subtext. A cyan accent is added exclusively
// for real-time signals (live room availability) — never for branding.
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        // Core surfaces — deep navy disc from the logo
        background: "#080B1D",
        surface: "#111834",
        "surface-elevated": "#1B2347",
        border: "#232B52",
        foreground: "#F4F6FB",
        muted: "#8A93B8",

        // Brand gradient anchors (red → yellow wordmark)
        jumanji: {
          red: "#E8352C",
          "red-dark": "#B8241C",
          yellow: "#FFC93C",
          "yellow-dark": "#E0A81E",
        },

        // Functional accent, live/real-time states only
        live: {
          DEFAULT: "#35D0E8",
          dim: "#1B7A8A",
        },

        success: "#3CCB7F",
        warning: "#FFC93C",
        danger: "#E8352C",
      },
      backgroundImage: {
        "jumanji-gradient": "linear-gradient(90deg, #E8352C 0%, #FFC93C 100%)",
        "jumanji-radial":
          "radial-gradient(circle at center, rgba(232,53,44,0.15) 0%, rgba(8,11,29,0) 70%)",
      },
      fontFamily: {
        display: ["var(--font-rajdhani)", "var(--font-cairo)", "sans-serif"],
        body: ["var(--font-cairo)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      keyframes: {
        "signal-pulse": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "signal-pulse": "signal-pulse 2s cubic-bezier(0,0,0.2,1) infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
