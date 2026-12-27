import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "node_modules/**", "test-results/**", "playwright-report/**", "public/sw.js", "next-env.d.ts"] },
  ...next,
  ...ts,
];

export default config;
