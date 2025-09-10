/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all React components
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",       // Indigo
        secondary: "#9333EA",     // Purple
        accent: "#F43F5E",        // Pink
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      animation: {
        "bounce-slow": "bounce 6s infinite",
        "spin-slow": "spin 10s linear infinite",
        "fadeIn": "fadeIn 2s ease-in-out",
        "gradient-x": "gradient-x 15s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        "gradient-x": {
          "0%, 100%": { "background-size": "200% 200%", "background-position": "left center" },
          "50%": { "background-size": "200% 200%", "background-position": "right center" },
        },
      },
    },
  },
  plugins: [],
};


