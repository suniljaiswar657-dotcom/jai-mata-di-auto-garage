import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        garage: {
          base: "#080b12",
          panel: "#111827",
          line: "#263244",
          muted: "#94a3b8",
          accent: "#f59e0b",
          cyan: "#22d3ee"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
