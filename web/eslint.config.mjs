import { defineConfig } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextCoreWebVitals,

  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },

  {
    files: ["src/features/legal/**/*.{js,jsx}"],
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },

  {
    files: ["src/shared/**/*.{js,ts,jsx,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*", "@/features/**"],
              message:
                "Shared modules cannot depend on feature modules. Move the code to the feature or invert the dependency.",
            },
          ],
        },
      ],
    },
  },

  {
    files: ["src/features/**/*.{js,jsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/app/*", "@/app/**"],
              message:
                "Feature modules cannot depend on the Next.js app layer. Invert the dependency through props or shared infrastructure.",
            },
            {
              group: ["@/lib/*", "@/lib/**"],
              message:
                "The legacy lib layer is not part of the architecture. Use shared infrastructure or feature-owned modules.",
            },
          ],
        },
      ],
    },
  },

  {
    files: [
      "src/features/generators/components/**/*.{js,jsx}",
      "src/features/generators/constants/**/*.{js,jsx}",
      "src/features/generators/hooks/**/*.{js,jsx}",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/features/generators/color/**",
                "@/features/generators/country/**",
                "@/features/generators/game/**",
                "@/features/generators/ip/**",
                "@/features/generators/job-title/**",
                "@/features/generators/movie-tv/**",
                "@/features/generators/name/**",
                "@/features/generators/password/**",
                "@/features/generators/phone-number/**",
                "@/features/generators/restaurant/**",
                "@/features/generators/team-name/**",
                "@/features/generators/things-to-draw/**",
                "@/features/generators/uuid/**",
                "@/features/generators/website/**",
              ],
              message:
                "Generator-shared modules cannot depend on a concrete generator implementation.",
            },
          ],
        },
      ],
    },
  },
]);
