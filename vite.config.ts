import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  plugins: [preact()],
  root: "src/client",
  build: {
    outDir: "../../dist/public",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      "/api": "http://localhost:3000",
      "/s": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
