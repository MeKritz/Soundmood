/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: { ink: "#101512", panel: "#19221d", muted: "#9ba79f", mint: "#b7f36b" }, boxShadow: { glow: "0 0 35px rgba(183,243,107,.12)" } } },
  plugins: []
};
