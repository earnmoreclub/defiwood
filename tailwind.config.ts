import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { parchment: "#F7F4ED", forest: "#34483A", clay: "#A56E52" },
    fontFamily: { serif: ["var(--font-cormorant)", "Georgia", "serif"], sans: ["var(--font-manrope)", "Arial", "sans-serif"] }
  } },
  plugins: []
} satisfies Config;