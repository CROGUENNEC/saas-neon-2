// ─────────────────────────────────────────────────────────────────────────────
// neon.ts : LA LISTE DES SERVICES NEON À ACTIVER
// S'exécute : seulement quand tu lances "neon deploy". Le site ne le lit jamais.
// Créé par : "neon init"
//
//   neon deploy  →  🟩 neon.ts  →  Neon active les services  →  .env.local
// ─────────────────────────────────────────────────────────────────────────────

// 🟩 SDK NEON : defineConfig aide à écrire cette configuration sans faute.
import { defineConfig } from "@neon/config/v1";

// 🟩 SDK NEON : tout le contenu de cet objet est lu par l'outil "neon".
export default defineConfig({
  // 🟩 SDK NEON : active l'authentification. Postgres est toujours inclus.
  auth: true,

  // 🟩 SDK NEON : les réglages de chaque branche. Une branche est une copie de ta
  // base, pratique pour faire des essais sans toucher aux vraies données.
  branch: (branch) => {
    // La branche principale (production) : on garde les réglages du projet.
    if (branch.isDefault) {
      return {};
    }
    // Une nouvelle branche d'essai : elle s'efface toute seule après 7 jours.
    // Pour en créer une : neon checkout <nom>
    if (!branch.exists) {
      return { ttl: "7d" };
    }
    // Une branche qui existe déjà : on ne change rien.
    return {};
  },
});
