import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)",
        card: "0 8px 22px rgba(15, 23, 42, 0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      colors: {
        ink: {
          900: "#0b1220",
          800: "#0f172a",
          700: "#1f2937"
        },
        sand: {
          50: "#fbfbfa",
          100: "#f7f6f3",
          200: "#efede7",
          300: "#e6e2d9"
        },
        blush: {
          50: "#fff7f9",
          100: "#ffe8ef",
          200: "#ffd1df",
          500: "#ff4d7d"
        },
        mint: {
          50: "#f3fffb",
          100: "#dbfff2",
          500: "#12b981"
        }
      }
    },
  },
  plugins: [],
} satisfies Config;
