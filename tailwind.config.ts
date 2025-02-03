import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "background-dark": "#11101A",
        "text-light": "#DDCCAA",
        "text-gray": "#6C757D",
        red: "#E31221",
      },
    },
  },
  plugins: [],
} satisfies Config;
