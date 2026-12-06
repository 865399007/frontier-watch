import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  base: "./",
  build: {
    chunkSizeWarningLimit: 800,
    // Pages can cache each model separately; the default build keeps the
    // same assets inline for scripts/standalone.mjs and file:// play.
    assetsInlineLimit: (path, data) => data.length < 8192 ||
      (mode !== "pages" && (path.endsWith(".glb") || path.endsWith("/armory-town.jpg") || path.includes("/src/items/") || path.includes("/src/unit-icons/"))),
  },
}));
