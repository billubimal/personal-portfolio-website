import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        card: "#111827",
        cyan: {
          brand: "#00E5FF"
        },
        violet: {
          brand: "#8B5CF6"
        },
        green: {
          brand: "#14F195"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(0, 229, 255, 0.24)",
        violet: "0 0 45px rgba(139, 92, 246, 0.22)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 20% 20%, rgba(0,229,255,.16), transparent 30%), radial-gradient(circle at 80% 0%, rgba(139,92,246,.18), transparent 32%), radial-gradient(circle at 70% 75%, rgba(20,241,149,.1), transparent 25%)"
      }
    }
  },
  plugins: [animate, typography]
};

export default config;
