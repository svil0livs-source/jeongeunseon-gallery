import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", ".next-old-*/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      // 작품 이미지는 압축·재인코딩 없이 원본 그대로 보여 주기 위해 <img>를 쓴다.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
