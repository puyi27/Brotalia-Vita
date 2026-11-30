import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F4EF",
        surface: "#ECE8DF",
        line: "#D8D3C8",
        ink: "#153B27",
        sprout: "#4E9A3B",
        clay: "#B85A3A",
        amber: "#C48A2C",
        screen: "#121413",
        phosphor: "#E6EFE9",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        shell: "1240px",
      },
      borderRadius: {
        xs: "2px",
      },
      letterSpacing: {
        label: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
