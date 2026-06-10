import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./vitest.setup.ts",
    coverage: {
      exclude: ["src/main.tsx"],
      include: ["src/**/*.{ts,tsx}"],
      reporter: ["text", "lcov"],
    },
  },
});
