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
        "dark-blue": "#222030",
        "light-blue": "#CED4DA",
        "sky-blue": "#0D6EFD",
        "text-light": "#DDCCAA",
        "text-gray": "#6C757D",
        "grayish-blue": "#24222F",
        purple: "#9747FF66",
        danger: "#DC3545",
        red: "#E31221",
      },
      fontFamily: {
        helvetica: ["var(--font-helvetica)"],
        montserrat: ["var(--font-montserrat)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
