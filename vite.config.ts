import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: { chunkSizeWarningLimit: 800, assetsInlineLimit: (path, data) => path.endsWith(".glb") || data.length < 8192 },
});
