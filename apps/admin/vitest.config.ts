import { defineConfig } from "vitest/config";

// Unit tests only; the Playwright specs in tests/ run through `playwright test`.
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
  },
});
