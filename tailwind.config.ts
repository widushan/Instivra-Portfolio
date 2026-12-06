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
        brand: {
          50: "#eafaf3",
          100: "#d0f4e4",
          200: "#a6e9cb",
          300: "#6edaa9",
          400: "#36c382",
          500: "#1FBF84", // Primary Green (EducateX)
          600: "#179b6b",
          700: "#147a55",
          800: "#136045",
          900: "#114f3a",
          950: "#0F2A24", // Dark Forest Green (EducateX Footer & Dark Heading)
        },
        surface: {
          mint: "#E8F8F1",
          peach: "#FDF1EA",
          blue: "#EAF2FD",
          lavender: "#F3E8FF",
          amber: "#FEF8E7",
        },
        dark: {
          forest: "#0F2A24",
          charcoal: "#162521",
          muted: "#4A6B62",
        }
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(31, 191, 132, 0.12)",
        card: "0 4px 20px -2px rgba(15, 42, 36, 0.06)",
        float: "0 20px 40px -15px rgba(15, 42, 36, 0.15)",
        glow: "0 0 25px rgba(31, 191, 132, 0.25)",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
