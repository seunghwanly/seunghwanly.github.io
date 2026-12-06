import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

const hangul = "한글 문구는 src/lib/content.ts 에 두고 여기서는 참조만 하세요.";

export default defineConfig([
  globalIgnores(["dist/**", ".astro/**", "node_modules/**"]),
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    // Korean copy lives in src/lib/content.ts only. Pages and components hold
    // structure and styling, so a Hangul string here means wording leaked out
    // of the single source and the two will drift apart.
    files: ["src/pages/**", "src/layouts/**", "src/components/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: "Literal[value=/[가-힣]/]", message: hangul },
        { selector: "TemplateElement[value.raw=/[가-힣]/]", message: hangul },
        { selector: "JSXText[value=/[가-힣]/]", message: hangul },
      ],
    },
  },
]);
