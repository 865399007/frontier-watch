import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const standalone = mode === "standalone";
  return {
    base: "./",
    build: {
      chunkSizeWarningLimit: 800,
      // Only the offline HTML needs the models embedded in JavaScript.
      assetsInlineLimit: (path, data) =>
        standalone || (!path.endsWith(".glb") && data.length < 8192),
      rollupOptions: standalone ? { output: { inlineDynamicImports: true } } : undefined,
    },
  };
});
