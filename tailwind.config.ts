import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          950: "#0A0908",
          900: "#111110",
          800: "#1A1918",
          700: "#26241F",
        },
        gold: {
          50:  "#FBF7EC",
          100: "#F1E7C6",
          200: "#E4D3A0",
          300: "#D4B878",
          400: "#C9A866",
          500: "#B8935A",
          600: "#8F6F3E",
          700: "#6B5330",
        },
        ivory: "#F5F1E8",
        bone: "#E8E2D0",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "serif"],
        display: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.28em",
        wider2: "0.18em",
      },
      animation: {
        "slow-zoom": "slowZoom 20s ease-in-out infinite alternate",
        "shimmer": "shimmer 3s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "marquee": "marquee 40s linear infinite",
      },
      keyframes: {
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
