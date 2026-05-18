import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F8F4ED",
          50: "#FCFAF6",
          100: "#F8F4ED",
          200: "#F1EADD",
        },
        champagne: {
          DEFAULT: "#C9A876",
          light: "#D9BC8E",
          dark: "#A8895C",
          deep: "#7A5928",
        },
        sand: {
          DEFAULT: "#E8DFD3",
          deep: "#D6C9B5",
        },
        charcoal: {
          DEFAULT: "#221E18",
          soft: "#3A332A",
          mute: "#6B6258",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.18em",
      },
      maxWidth: {
        shell: "78rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fadeUp 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-up-slow": "fadeUp 1.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
