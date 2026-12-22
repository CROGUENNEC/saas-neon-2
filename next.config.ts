// ─────────────────────────────────────────────────────────────────────────────
// next.config.ts : LES RÉGLAGES DE NEXT.JS
// Lu par : next dev et next build. Créé par create-next-app.
// Aucun SDK Neon ici.
// ─────────────────────────────────────────────────────────────────────────────

// Le type qui vérifie les réglages. Il sert à TypeScript seulement.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prépare à l'avance tout ce qui ne change pas dans une page. Le reste,
  // placé dans <Suspense>, est calculé à chaque visite.
  cacheComponents: true,
  // Précharge la partie fixe des pages, pour une navigation plus rapide.
  partialPrefetching: true,
  // Turbopack assemble le code. Ici, il confie les fichiers .css à Tailwind.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Donne ces réglages à Next.js.
export default nextConfig;
