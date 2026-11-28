import type { Config } from "tailwindcss";

const config: Config = {
  content: [
<<<<<<< HEAD
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
=======
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        bg: {
          base: "#0A0A0A",
          surface: "#111111",
          elevated: "#181818",
          overlay: "#1F1F1F",
        },
        accent: {
          fire: "#E8643C",
          ember: "#F0A56A",
        },
        text: {
          primary: "#F0EDE6",
          secondary: "#9B9891",
          tertiary: "#5A5854",
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.7)" },
        },
      },
      maxWidth: {
        container: "1200px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16, 1, 0.3, 1)",
>>>>>>> light-theme
      },
    },
  },
  plugins: [],
};
<<<<<<< HEAD
=======

>>>>>>> light-theme
export default config;
