import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "node_modules",
      "dist",
      "build",
      "**/*.js",
    ],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: "module",
      },
      globals: {
        console: "readonly",
        exports: "readonly",
      },
    },
    rules: {
      "no-console": "off",
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
];
