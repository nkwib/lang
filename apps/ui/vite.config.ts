import adapter from "@sveltejs/adapter-node";
import { defineConfig } from "vitest/config";
import { sveltekit } from "@sveltejs/kit/vite";

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })],
  test: { environment: "jsdom", include: ["tests/**/*.spec.ts"] }
});
