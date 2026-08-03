import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#05060A",
          surface: "#0D0F16",
          raised: "#12141D",
        },
        line: "rgba(255,255,255,0.08)",
        ink: {
          DEFAULT: "#F5F6FA",
          secondary: "#A0A3B1",
          muted: "#5C6070",
        },
        brand: {
          indigo: "#6C5CE7",
          violet: "#8B5CF6",
          cyan: "#00D2FF",
          mint: "#3EF7C4",
        },
        state: {
          success: "#3EF7C4",
          warning: "#FFB547",
          error: "#FF5C7C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #6C5CE7 0%, #00D2FF 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, rgba(108,92,231,0.15) 0%, rgba(0,210,255,0.15) 100%)",
        "radial-fade": "radial-gradient(circle at 50% 0%, rgba(108,92,231,0.18), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(108,92,231,0.35)",
        "glow-cyan": "0 0 40px rgba(0,210,255,0.25)",
        card: "0 8px 30px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 30s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
