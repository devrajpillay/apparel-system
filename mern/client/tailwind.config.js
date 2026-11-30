export default {
  content: ["./src/components/ui/**/*.{tsx,ts}", "./src/rail-entry.tsx"],
  important: ".rail-widget",
  darkMode: "class",
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--rail-bg) / <alpha-value>)",
        foreground: "rgb(var(--rail-fg) / <alpha-value>)",
        muted: { foreground: "rgb(var(--rail-muted) / <alpha-value>)" },
        card: {
          DEFAULT: "rgb(var(--rail-card) / <alpha-value>)",
          foreground: "rgb(var(--rail-fg) / <alpha-value>)",
        },
        border: "rgb(255 255 255 / .16)",
        ring: "#d2bea1",
      },
    },
  },
  plugins: [],
};
