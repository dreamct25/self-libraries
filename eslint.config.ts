import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs,ts}"], 
    plugins: { js },
    ignores: ['script/*'],
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      'no-unused-vars': 'warn'
    } 
  },
  {
    ignores: ['vite.config.ts'],
    ...tseslint.configs.recommended
  }
]);
