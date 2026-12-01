import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: { assetsInlineLimit: 200_000, chunkSizeWarningLimit: 800 },
});
