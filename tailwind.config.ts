import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#132A13",
          secondary: "#495057",
          light: "#ADB5BD",
        },
      },
      fontFamily: {
        pirulen: ["Pirulen", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      spacing: {
        "8px": "8px",
      },
    },
  },
  plugins: [],
};

export default config;
