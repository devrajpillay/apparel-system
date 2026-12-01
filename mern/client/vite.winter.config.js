import { defineConfig } from "vite";

export default defineConfig({
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: "../../assets/winter/runtime",
    emptyOutDir: true,
    minify: "esbuild",
    lib: {
      entry: {
        winter: "src/winter/winter-entry.ts",
        "season-footer": "src/footer/footer-entry.ts",
      },
      formats: ["es"],
      fileName: (_format, name) => name + ".js",
    },
  },
});
