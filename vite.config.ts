import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base keeps the build portable: it works on Vercel, Netlify,
// GitHub Pages, or any static file host without further configuration.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { port: 5173, open: true },
  build: { outDir: "dist", sourcemap: false },
});
