import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#05070B",
        carbon: "#0D1117",
        graphite: "#161B22",
        electric: "#0090FF",
        cyan: "#22E5FF",
        silver: "#C8CDD3",
        steel: "#7C8798",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(34,229,255,0.08) 0%, rgba(5,7,11,0) 60%)",
        "electric-gradient": "linear-gradient(90deg, #0090FF 0%, #22E5FF 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(34,229,255,0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
