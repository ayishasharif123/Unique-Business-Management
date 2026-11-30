import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ubm: {
          dark: {
            950: "#090F0E",
            900: "#101817",
            800: "#17231F",
            700: "#22332D",
            600: "#2F443C",
          },
          sea: {
            DEFAULT: "#0F4C45",
            dark: "#0A3631",
            light: "#186A61",
            hover: "#145952",
          },
          moss: {
            DEFAULT: "#3F5F4A",
            light: "#537C62",
            dark: "#2C4334",
          },
          emerald: {
            DEFAULT: "#19A974",
            light: "#25D998",
            dark: "#128259",
            glow: "rgba(25, 169, 116, 0.2)",
          },
          purple: {
            DEFAULT: "#5B3A70",
            light: "#7B5196",
            dark: "#402850",
            glow: "rgba(91, 58, 112, 0.25)",
          },
          plum: {
            DEFAULT: "#7A4E78",
            light: "#9A6897",
            dark: "#573555",
          },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "emerald-glow": "0 0 20px rgba(25, 169, 116, 0.35)",
        "purple-glow": "0 0 20px rgba(91, 58, 112, 0.4)",
        "card-glow": "0 10px 30px -10px rgba(15, 76, 69, 0.5)",
      },
    },
  },
  plugins: [],
};
export default config;
