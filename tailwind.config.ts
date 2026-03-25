import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design System Colors - The Kinetic Architect
        background: "#060e20",
        surface: "#060e20",
        "surface-dim": "#060e20",
        "surface-bright": "#1f2b49",
        "surface-container-lowest": "#000000",
        "surface-container-low": "#091328",
        "surface-container": "#0f1930",
        "surface-container-high": "#141f38",
        "surface-container-highest": "#192540",
        "surface-variant": "#192540",
        "surface-tint": "#69daff",

        primary: "#69daff",
        "primary-container": "#00cffc",
        "primary-dim": "#00c0ea",
        "primary-fixed": "#00cffc",
        "primary-fixed-dim": "#00c0ea",
        "on-primary": "#004a5d",
        "on-primary-container": "#004050",

        secondary: "#d7e4ec",
        "secondary-container": "#3c494f",
        "secondary-dim": "#c9d6de",
        "on-secondary": "#47545a",
        "on-secondary-container": "#c5d2da",

        tertiary: "#a68cff",
        "tertiary-container": "#7c4dff",
        "tertiary-dim": "#7e51ff",
        "on-tertiary": "#25006b",
        "on-tertiary-container": "#ffffff",

        "on-background": "#dee5ff",
        "on-surface": "#dee5ff",
        "on-surface-variant": "#a3aac4",

        outline: "#6d758c",
        "outline-variant": "#40485d",

        error: "#ff716c",
        "error-container": "#9f0519",
        "on-error": "#490006",
      },
      fontFamily: {
        "space-grotesk": ["var(--font-space-grotesk)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
      },
      borderRadius: {
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #69daff, #00cffc)",
        "gradient-tertiary": "linear-gradient(135deg, #a68cff, #7c4dff)",
      },
      boxShadow: {
        primary: "0 0 32px 0 rgba(105, 218, 255, 0.10)",
        glow: "0 0 8px 2px rgba(105, 218, 255, 0.4)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
