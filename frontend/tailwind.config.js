/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0f",
        "bg-alt": "#0f0f18",
        surface: "#13131f",
        "surface-2": "#1a1a2e",
        border: "#1e1e35",
        accent: "#6c63ff",
        "accent-2": "#a78bfa",
        muted: "#8888aa",
        dim: "#555577",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
