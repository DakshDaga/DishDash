/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#11100e",
        charcoal: "#171614",
        saffron: "#f4a43a",
        cream: "#f7ead7"
      },
      boxShadow: {
        glow: "0 20px 70px rgba(244, 164, 58, 0.12)",
        card: "0 18px 50px rgba(0, 0, 0, 0.35)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

