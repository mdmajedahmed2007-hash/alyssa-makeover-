import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FCF8EE",
        cream: "#F5ECD7",
        emerald: { DEFAULT: "#0B3D2E", deep: "#052419", soft: "#14532D", pale: "#E3EDE4" },
        gold: { DEFAULT: "#B98A2F", soft: "#E7CF9B", pale: "#F3E5C3" },
        ink: "#17251E",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
