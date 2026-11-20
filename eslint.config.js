import eslintJs from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        ignores: [
            "**/node_modules/**",
            "**/build/**",
            "**/dist/**",
            "**/coverage/**",
            "app/routeTree.gen.ts",
            "**/.vercel/**",
            ".agents/**",
        ],
    },
    {
        files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
        extends: [eslintJs.configs.recommended],
        languageOptions: {
            globals: globals.node,
        },
    },
    {
        files: ["app/**/*.{ts,tsx}"],
        extends: [
            tseslint.configs.recommended,
            eslintReact.configs["recommended-typescript"],
        ],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    },
    {
        files: ["*.config.{ts,mts,cts}", "vite.config.ts"],
        extends: [tseslint.configs.recommended],
        languageOptions: {
            globals: globals.node,
        },
    },
]);
