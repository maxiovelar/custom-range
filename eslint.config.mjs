import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
    globalIgnores([".git", ".next", "coverage", ".swc", "next-env.d.ts", "mock-server"]),
    ...nextVitals,
    ...nextTs,
]);