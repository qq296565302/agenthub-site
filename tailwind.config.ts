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
        "expo-black": "#000000",
        "near-black": "#1c2024",
        "cloud-gray": "#f0f0f3",
        "pure-white": "#ffffff",
        "slate-gray": "#60646c",
        "mid-slate": "#555860",
        "silver": "#b0b4ba",
        "pewter": "#999999",
        "light-silver": "#cccccc",
        "dark-slate": "#363a3f",
        "charcoal": "#333333",
        "link-cobalt": "#0d74ce",
        "legal-blue": "#476cff",
        "widget-sky": "#47c2ff",
        "preview-purple": "#8145b5",
        "widget-dark": "#1a1a1a",
        "banner-dark": "#171717",
        "warning-amber": "#ab6400",
        "destructive-rose": "#eb8e90",
        "border-lavender": "#e0e1e6",
        "input-border": "#d9d9e0",
        "dark-focus-ring": "#2547d0",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans SC",
          "-apple-system",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "Apple Color Emoji",
          "Segoe UI Emoji",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "36px",
        pill: "9999px",
      },
      boxShadow: {
        whisper:
          "rgba(0,0,0,0.08) 0px 3px 6px, rgba(0,0,0,0.07) 0px 2px 4px",
        elevated:
          "rgba(0,0,0,0.1) 0px 10px 20px, rgba(0,0,0,0.05) 0px 3px 6px",
      },
      letterSpacing: {
        display: "-0.04em",
        "display-lg": "-0.06em",
        heading: "-0.02em",
        subheading: "-0.01em",
      },
      spacing: {
        section: "6rem",
        "section-lg": "9rem",
        "section-xl": "12rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "slide-in-left": "slideInLeft 0.6s ease-out",
        "slide-in-right": "slideInRight 0.6s ease-out",
        blink: "blink 1s step-end infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
