import { nextui } from "@nextui-org/react";

/** @type {import('tailwindcss').Config} */
export default {
  // Wymuszamy skanowanie absolutnie wszystkiego
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#D4AF37",
      },
    },
  },
  darkMode: "class",
  plugins: [nextui()],
};