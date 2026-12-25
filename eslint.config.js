import js from "@eslint/js";
import { globalIgnores } from "eslint/config";
import { qwikEslint9Plugin } from "eslint-plugin-qwik";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  globalIgnores([
    "dist",
    "server",
    "public",
    "src/generated",
    "PRPs",
    "eslint.config.js",
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  qwikEslint9Plugin.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      // Reason: the pictures are cached files shared by many pages. This rule
      // asks to copy each one into the HTML instead.
      "qwik/jsx-img": "off",
    },
  },
);
