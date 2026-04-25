/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#070D17",
          800: "#0A1628",
          700: "#0D1B2A",
          600: "#142436",
          500: "#1F3147",
        },
        amber: {
          50: "#FBF3DD",
          100: "#F5E2B3",
          200: "#EFCD81",
          300: "#E8B756",
          400: "#D4A24C",
          500: "#B7862A",
          600: "#8E661D",
        },
        cream: {
          50: "#FBF7EE",
          100: "#F5F0E8",
          200: "#EDE3CF",
          300: "#DCCBA9",
        },
        ruby: {
          500: "#A52A37",
          600: "#7A1F2B",
          700: "#581620",
        },
        moss: {
          500: "#3C5A3F",
          600: "#2A4230",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", '"Fraunces"', "serif"],
        sans: ["var(--font-dmsans)", '"DM Sans"', "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", '"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        "ticker": "ticker 40s linear infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "shine": "shine 3s ease-in-out infinite",
        "pulse-slow": "pulseSlow 2.4s ease-in-out infinite",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shine: {
          "0%, 100%": { opacity: 0.4 },
          "50%": { opacity: 1 },
        },
        pulseSlow: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.6, transform: "scale(1.4)" },
        },
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
