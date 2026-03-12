import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "600px",
      md: "1064px",
      lg: "1280px",
      xl: "1400px",
    },
    extend: {
      colors: {
        "forest-deep": "#0F3D2E",
        "forest-mid": "#0F6E56",
        "forest-light": "#1D9E75",
        "forest-pale": "#E1F5EE",
        "stone-dark": "#2C2C2A",
        "stone-mid": "#5F5E5A",
        "stone-light": "#D3D1C7",
        "stone-pale": "#F5F4F0",
        "earth-amber": "#BA7517",
        "earth-amber-bg": "#FAEEDA",
      },
      fontFamily: {
        heading: ["Mulish", "sans-serif"],
        body: ["Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
