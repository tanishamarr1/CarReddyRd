/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#0A0A0E",
          950: "#050506",
        },
        surface: {
          DEFAULT: "#131318",
          raised: "#1A1A21",
          border: "#26262F",
        },
        ink: {
          DEFAULT: "#F5F5F7",
          muted: "#9C9CA8",
          faint: "#595964",
        },
        magenta: {
          DEFAULT: "#FF2D78",
          soft: "#FF5C97",
          dim: "#8C1745",
        },
        amber: {
          DEFAULT: "#FFB020",
          soft: "#FFC85C",
          dim: "#8C5F0F",
        },
        status: {
          available: "#33D17A",
          reserved: "#FFB020",
          sold: "#595964",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        wordmark: ["'Montserrat'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #FF2D78 0%, #FF6A3D 50%, #FFB020 100%)",
        "brand-radial": "radial-gradient(circle at top left, rgba(255,45,120,0.18), transparent 45%), radial-gradient(circle at bottom right, rgba(255,176,32,0.14), transparent 45%)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -8px rgba(0,0,0,0.5)",
        glow: "0 0 0 1px rgba(255,45,120,0.25), 0 8px 30px -6px rgba(255,107,32,0.25)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        fadeUp: "fadeUp .5s ease forwards",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
