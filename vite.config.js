import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

// Bibliotecas vão para vendor.js; o código do site fica legível em app.js.
const compactaVendor = {
  name: "compacta-vendor",
  renderChunk: (codigo, chunk) =>
    chunk.name === "vendor" ? transformWithEsbuild(codigo, "vendor.js", { minify: true, legalComments: "none" }) : null,
};
const semCrossorigin = { name: "sem-crossorigin", enforce: "post", transformIndexHtml: (h) => h.replaceAll(" crossorigin src", " src").replaceAll(" crossorigin href=\"./", " href=\"./") };

export default defineConfig({
  base: "./",
  plugins: [react(), compactaVendor, semCrossorigin],
  build: {
    minify: false,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        entryFileNames: "app.js",
        chunkFileNames: "[name].js",
        assetFileNames: "[name][extname]",
        manualChunks: (id) => (id.includes("node_modules") ? "vendor" : undefined),
      },
    },
  },
});
