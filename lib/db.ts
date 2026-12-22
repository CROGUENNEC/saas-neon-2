// ─────────────────────────────────────────────────────────────────────────────
// lib/db.ts : LA CONNEXION À LA BASE DE DONNÉES
// S'exécute : sur le serveur, jamais dans le navigateur.
// Utilisé par : app/page.tsx
//
//   app/page.tsx  →  getSql()  →  🟩 neon(url)  →  base Postgres chez Neon
//
// Repère utilisé dans tout le projet :
//   🟩 SDK NEON = la ligne utilise un outil fourni par Neon.
//   Sans repère = Next.js, React, shadcn/ui ou du code écrit pour ce projet.
// ─────────────────────────────────────────────────────────────────────────────

// 🟩 SDK NEON : on importe la fonction neon() depuis le paquet officiel de Neon.
// Elle sait envoyer des requêtes SQL à ta base par HTTPS.
import { neon } from "@neondatabase/serverless";

// Notre fonction : elle prépare la connexion. "export" la rend utilisable ailleurs.
export function getSql() {
  // On lit l'adresse secrète de la base dans .env.local.
  // Elle contient ton mot de passe, elle doit donc rester côté serveur.
  const url = process.env.DATABASE_URL;

  // Si l'adresse est absente, on s'arrête avec un message clair.
  if (!url) {
    throw new Error("DATABASE_URL est absente. Ajoute-la dans .env.local");
  }

  // 🟩 SDK NEON : neon(url) fabrique l'outil "sql", déjà réglé sur ta base.
  // Rien n'est encore envoyé : la requête partira quand on écrira sql`SELECT ...`.
  return neon(url);
}
