// ─────────────────────────────────────────────────────────────────────────────
// lib/auth.ts : LA CONNEXION AU SERVICE D'AUTHENTIFICATION DE NEON
// S'exécute : sur le serveur.
// Utilisé par : proxy.ts (contrôle), app/actions.ts (formulaires), app/page.tsx (accueil)
//
//   nos fichiers  →  🟩 auth  →  Neon Auth  →  schéma neon_auth de ta base
//
// Neon Auth garde les comptes. Les mots de passe y sont hachés, donc illisibles.
// ─────────────────────────────────────────────────────────────────────────────

// 🟩 SDK NEON : createNeonAuth est la version du SDK prévue pour un serveur Next.js.
import { createNeonAuth } from "@neon/auth/next/server";

// 🟩 SDK NEON : on crée l'objet "auth", une seule fois, pour tout le projet.
// Il fournit auth.signUp, auth.signIn, auth.signOut, auth.getSession et auth.middleware.
export const auth = createNeonAuth({
  // 🟩 SDK NEON : l'adresse de ton service d'authentification, écrite par "neon deploy".
  // Le "!" dit à TypeScript : « cette variable existe, fais-moi confiance ».
  baseUrl: process.env.NEON_AUTH_BASE_URL!,

  // 🟩 SDK NEON : la clé qui signe un cookie de session. Elle évite d'interroger
  // Neon à chaque page, et empêche quelqu'un de fabriquer un faux cookie.
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
});
