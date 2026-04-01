import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#fdf8f2",
          100: "#f5f0e8",
          200: "#e8e0d5",
          300: "#ddd6cc",
          400: "#c4b09a",
          500: "#a08060",
          600: "#8b6542",
          700: "#c47b3a",
          800: "#8b4a0a",
          900: "#2c2318",
          950: "#1a1309",
        },
        forest: {
          DEFAULT: "#2c2318",
          light: "#4a3728",
        },
        stone: {
          muted: "#6b5d4f",
          soft: "#8b7b6e",
          hint: "#9a8070",
        },
        amber: {
          primary: "#c47b3a",
          dark: "#8b4a0a",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "scale-in": "scaleIn 0.3s ease forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      maxWidth: {
        "screen-xl": "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
