import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "report/**",
      "playwright-report/**",
      "test-results/**",
      "generator-status/report/**",
      "generator-status/dist/**",
    ],
  },
  {
    files: ["**/*.js", "**/*.mjs"],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
];
