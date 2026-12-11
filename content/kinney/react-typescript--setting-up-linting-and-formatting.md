---
title: "Setting Up Linting and Formatting (ضبط الفحص الساكن والتنسيق)"
lang: ar
source: "https://stevekinney.com/courses/react-typescript/setting-up-linting-and-formatting"
---

## Linting and formatting setup (ضبط الفحص الساكن والتنسيق)

لا يكتمل أي إعداد لـ TypeScript دون فحص ساكن سليم. إليك إعدادًا متينًا لـ ESLint مع React 19 و TypeScript:

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D eslint-plugin-react eslint-plugin-react-hooks
npm install -D prettier eslint-config-prettier
```

أنشئ ملف `.eslintrc.json`:

```json
{
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint", "react"],
  "rules": {
    "react/react-in-jsx-scope": "off",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-explicit-any": "warn"
  },
  "settings": {
    "react": {
      "version": "detect"
    }
  }
}
```

وكذلك ملف `.prettierrc.json`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```
