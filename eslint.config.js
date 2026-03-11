import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginReactRefresh from "eslint-plugin-react-refresh";
import stylistic from "@stylistic/eslint-plugin";
import { globalIgnores } from "eslint/config";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
  jsxA11y.flatConfigs.recommended,
  { ...globalIgnores(["**/responses/*", "**/components/ui/**"]) },
  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
  { languageOptions: { globals: globals.browser } },
  pluginReactHooks.configs.flat.recommended,
  pluginReactRefresh.configs.recommended,
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...pluginReact.configs.flat.recommended,
    rules: {
      ...pluginReact.configs.flat.recommended.rules,
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
      "react/prop-types": "off",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  stylistic.configs.customize({
    indent: 2,
    quotes: "double",
    semi: true,
    jsx: true,
    arrowParens: true,
    braceStyle: "1tbs",
    quoteProps: "as-needed",
    commaDangle: "only-multiline",
  }),
  {
    files: ["**/*.tsx"],
    rules: {
      "@stylistic/jsx-one-expression-per-line": "off",
    },
  },
  {
    rules: {
      "prefer-template": "error",
      "@stylistic/operator-linebreak": "off",
      "@stylistic/multiline-ternary": "off",
    },
  },
];
