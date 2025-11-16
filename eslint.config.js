import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import pluginPrettier from "eslint-plugin-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    ignores: ["node_modules", "dist"],
    languageOptions: {
      parser: tseslint.parser,
      globals: {
        ...globals.node, // ✅ Node environment, not browser
      },
    },
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tseslint.configs.recommended.rules,
      "prettier/prettier": "error", // ✅ Show Prettier issues in ESLint
    },
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      prettier, // ✅ Disable ESLint rules that conflict with Prettier
    ],
  },
]);
