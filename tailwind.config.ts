import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        link: "rgb(var(--link) / <alpha-value>)",
      },
      fontFamily: {
        // San Francisco sur les appareils Apple, Inter ailleurs
        sans: ["-apple-system", "BlinkMacSystemFont", "var(--font-sans)", "sans-serif"],
      },
      maxWidth: { page: "1028px" },
    },
  },
  plugins: [],
};

export default config;
