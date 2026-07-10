import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#05070C",
          50: "#F4F6FB",
          900: "#05070C",
          800: "#0A0D16",
          700: "#10131F",
          600: "#171B2B",
        },
        signal: {
          DEFAULT: "#3D5AFE",
          50: "#EEF1FF",
          100: "#D6DEFF",
          400: "#5B74FF",
          500: "#3D5AFE",
          600: "#2A3FD6",
          900: "#0E1B4D",
        },
        mist: {
          DEFAULT: "#8A93A6",
          200: "#C7CCDA",
          400: "#8A93A6",
          600: "#5B6479",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(61,90,254,0.25), transparent)",
        "aurora":
          "conic-gradient(from 180deg at 50% 50%, #3D5AFE, #0E1B4D, #05070C, #3D5AFE)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        blink: "blink 1.1s step-end infinite",
        float: "float 8s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
