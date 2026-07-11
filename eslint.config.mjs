import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Clean-architecture boundary: the UI never knows which CMS is in use.
  // Sanity-specific imports are only allowed inside the adapter layer,
  // Studio code, the revalidation webhook, and scripts.
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/lib/cms/*",
                "sanity",
                "sanity/*",
                "next-sanity",
                "next-sanity/*",
                "@sanity/*",
              ],
              message:
                "CMS-specific code is only importable from the adapter (lib/cms), sanity/ Studio code, app/studio, app/api/revalidate, and scripts/. UI must depend on lib/content (domain/services) only.",
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      "lib/cms/**",
      "lib/content/repository.ts",
      "sanity/**",
      "sanity.config.ts",
      "sanity.cli.ts",
      "app/studio/**",
      "app/api/revalidate/**",
      "scripts/**",
    ],
    rules: {
      "no-restricted-imports": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
