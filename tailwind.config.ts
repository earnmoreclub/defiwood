import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { parchment: "#F5F1E8", porcelain: "#FBFAF6", ink: "#242521", forest: "#34483A", clay: "#A56F52", sand: "#D9D1C2" },
    fontFamily: { serif: ["var(--font-cormorant)", "Georgia", "serif"], sans: ["var(--font-manrope)", "Arial", "sans-serif"] }
  } },
  plugins: []
} satisfies Config;