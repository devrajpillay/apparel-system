import { defineConfig } from "vite";

export default defineConfig({
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: "../../assets/winter/runtime",
    emptyOutDir: true,
    minify: "esbuild",
    lib: {
      entry: "src/winter/winter-entry.ts",
      formats: ["es"],
      fileName: () => "winter.js",
    },
  },
});
