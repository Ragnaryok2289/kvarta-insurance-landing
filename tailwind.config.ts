import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#1F2933",
        ink: "#111827",
        navy: "#12304A",
        paper: "#F6F8FA",
        line: "#DCE3EA",
        accent: "#0F766E",
        accentSoft: "#E7F5F2",
        warn: "#B7791F",
        warnSoft: "#FFF8E8",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(18, 48, 74, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
