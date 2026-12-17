import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "../crates/praxis-llm-guard/assets",
    emptyOutDir: true,
    lib: {
      entry: "src/index.tsx",
      formats: ["es"],
      fileName: () => "praxis-llm-guard-module.v0.4.12.js",
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
