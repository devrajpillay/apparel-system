import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
export default defineConfig({
  plugins: [react()],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    outDir: "../../rail-assets",
    emptyOutDir: true,
    lib: {
      entry: "src/rail-entry.tsx",
      formats: ["es"],
      fileName: () => "product-rail.js",
    },
    rollupOptions: { output: { assetFileNames: "product-rail.[ext]" } },
  },
});
