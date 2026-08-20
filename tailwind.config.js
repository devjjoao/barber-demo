/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080808",
        surface: {
          DEFAULT: "#101010",
          elevated: "#161616",
          card: "#121212",
          border: "#242424",
        },
        gold: {
          light: "#F3E5AB",
          DEFAULT: "#D4AF37",
          dark: "#AA820A",
          glow: "rgba(212, 175, 55, 0.15)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F9E79F 0%, #D4AF37 50%, #997B24 100%)",
        "gold-gradient-hover": "linear-gradient(135deg, #FFF0B3 0%, #E5C158 50%, #B8922C 100%)",
        "dark-card-gradient": "linear-gradient(180deg, rgba(24,24,24,0.7) 0%, rgba(12,12,12,0.95) 100%)",
      },
      boxShadow: {
        "gold-sm": "0 2px 12px -2px rgba(212, 175, 55, 0.2)",
        "gold-md": "0 4px 24px -2px rgba(212, 175, 55, 0.3)",
        "gold-lg": "0 10px 40px -5px rgba(212, 175, 55, 0.4)",
        "luxury-card": "0 15px 35px -10px rgba(0, 0, 0, 0.8)",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        "pulse-glow": "pulseGlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};
