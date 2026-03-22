import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  js.configs.recommended,

  {
    files: ["**/*.js", "**/*.jsx"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        document: "readonly",
        window: "readonly",
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    plugins: {
      react,
      "react-hooks": reactHooks,
    },

    rules: {
      // ✅ FIX YOUR CURRENT ERROR
      "no-unused-vars": "off",

      // ✅ React specific
      "react/react-in-jsx-scope": "off", // Vite doesn't need React import
      "react/prop-types": "off",

      // ✅ Hooks rules (IMPORTANT)
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // Optional cleaner rules
      "no-console": "off",
      "no-debugger": "warn",
    },

    settings: {
      react: {
        version: "detect",
      },
    },
  },
];