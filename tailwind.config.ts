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
          50: "#f0f9fb",
          100: "#daf1f5",
          200: "#b8e3ec",
          300: "#87cedd",
          400: "#4fb1c7",
          500: "#2f95ad",
          600: "#297a92",
          700: "#276278",
          800: "#275064",
          900: "#254455",
          950: "#132c39",
        },
        teal: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          500: "#14b8a6",
          600: "#0d9488",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Inter",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 2px 8px rgba(19, 44, 57, 0.06), 0 1px 2px rgba(19, 44, 57, 0.04)",
        softer: "0 8px 24px rgba(19, 44, 57, 0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
