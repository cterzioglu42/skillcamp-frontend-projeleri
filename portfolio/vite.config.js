import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Netlify: tüm yollar index.html'e yönlensin (React Router)
const redirects = {
  name: "netlify-redirects",
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "_redirects", source: "/* /index.html 200\n" });
  },
};

export default defineConfig({ plugins: [react(), redirects], build: { assetsDir: "" } });
