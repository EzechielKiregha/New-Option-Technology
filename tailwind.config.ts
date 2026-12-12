import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-electrolize)", "var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-electrolize)", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#09090b",
        paper: "#fafafa",
        line: "#e4e4e7",
        ring: "hsl(240 5.9% 10%)",
        amber: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#D4AF37",
          600: "#B88900",
          700: "#927000",
          800: "#715600",
          900: "#473600",
          DEFAULT: "#D4AF37",
        },
      },
      boxShadow: {
        soft: "0 24px 80px rgba(9, 9, 11, 0.08)",
        amber: "0 4px 20px rgba(212, 175, 55, 0.16)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    }
  },
  plugins: [tailwindAnimate]
};

export default config;
