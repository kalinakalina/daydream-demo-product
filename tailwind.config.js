/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "var(--color-brand)", emphasis: "var(--color-brand-emphasis)" },
        surface: "var(--color-surface)",
        text: "var(--color-text)",
        muted: "var(--color-muted)"
      },
      borderRadius: { lg: "var(--radius-lg)", md: "var(--radius-md)", sm: "var(--radius-sm)" },
      boxShadow: { card: "0 8px 24px rgba(0,0,0,0.08)" }
    },
  },
  plugins: [],
}
