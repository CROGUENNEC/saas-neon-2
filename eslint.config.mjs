// ─────────────────────────────────────────────────────────────────────────────
// eslint.config.mjs : LE CORRECTEUR DE CODE
// Lu par : npm run lint. Il signale les erreurs et les mauvaises habitudes.
// Aucun SDK Neon ici.
// ─────────────────────────────────────────────────────────────────────────────

// Les outils pour écrire cette configuration.
import { defineConfig, globalIgnores } from "eslint/config";
// Les règles conseillées par Next.js.
import nextVitals from "eslint-config-next/core-web-vitals";
// Les règles pour TypeScript.
import nextTs from "eslint-config-next/typescript";

// On réunit toutes les règles. "..." recopie le contenu de chaque liste.
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Les fichiers créés automatiquement ne sont pas vérifiés.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

// Donne ces réglages à ESLint.
export default eslintConfig;
