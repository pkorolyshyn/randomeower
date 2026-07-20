import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    clearMocks: true,
    restoreMocks: true,
    setupFiles: ["./tests/setup.js"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["**/*.js"],
      exclude: [
        "index.js",
        "coverage/**",
        "node_modules/**",
        "tests/**",
        "**/*.test.js",
      ],
      reportOnFailure: true,
    },
  },
});
