// ─────────────────────────────────────────────────────────────────────────────
// app/page.tsx : LA PAGE D'ACCUEIL, à l'adresse "/"
// S'exécute : sur le serveur, qui envoie ensuite le résultat au navigateur.
// Réservée aux personnes connectées : c'est proxy.ts qui contrôle l'entrée.
//
//   Home ─┬─ CurrentUser  →  🟩 auth.getSession()  →  qui est connecté ?
//         └─ NeonStatus   →  🟩 sql`SELECT ...`    →  la base répond-elle ?
// ─────────────────────────────────────────────────────────────────────────────

// React : Suspense affiche un texte d'attente pendant qu'une partie se charge.
import { Suspense } from "react";
// Next.js : connection() signale un contenu à recalculer à chaque visite.
import { connection } from "next/server";
// Notre action de déconnexion.
import { signOut } from "@/app/actions";
// Notre carte centrée.
import { PageCard } from "@/components/page-card";
// Le bouton de shadcn/ui.
import { Button } from "@/components/ui/button";
// Notre objet "auth", créé avec le SDK Neon.
import { auth } from "@/lib/auth";
// Notre connexion à la base, créée avec le SDK Neon.
import { getSql } from "@/lib/db";

// Pose une question simple à la base : « quelle heure est-il chez toi ? »
async function askNeon() {
  // "try" essaie. Si quelque chose casse, on passe dans "catch".
  try {
    // 🟩 SDK NEON : "sql" est l'outil fabriqué par neon(url) dans lib/db.ts.
    const sql = getSql();
    // 🟩 SDK NEON : sql`...` envoie la requête à Neon et attend les lignes.
    // Avec une valeur, écris sql`... WHERE id = ${id}` : le SDK l'envoie à part,
    // ce qui protège contre les injections SQL.
    const rows = await sql`SELECT now()::text AS heure, current_database() AS base`;
    // Le résultat est un tableau de lignes. On garde la première.
    return rows[0];
  } catch (error) {
    // Le détail reste dans le terminal, il ne part pas dans le navigateur.
    console.error("Connexion à Neon impossible :", error);
    // "null" veut dire : pas de résultat.
    return null;
  }
}

// Affiche l'état de la base. Ce composant s'exécute sur le serveur.
async function NeonStatus() {
  await connection(); // Interroge la base à chaque visite, pas pendant le build.
  const result = await askNeon(); // Attend la réponse de la base.

  // Pas de réponse : on affiche un encadré rouge.
  if (!result) {
    return (
      <p className="rounded-sm bg-destructive-soft px-4 py-3 text-destructive">
        Pas encore connecté. Vérifie DATABASE_URL dans .env.local, puis regarde
        l&apos;erreur dans le terminal.
      </p>
    );
  }

  // Une réponse : on affiche un encadré vert avec les deux colonnes du SELECT.
  return (
    <div className="space-y-1 rounded-sm bg-success-soft px-4 py-3">
      <p className="font-bold text-success">Connecté à Neon ✅</p>
      <p>Base : {result.base}</p>
      <p>Heure donnée par la base : {result.heure}</p>
    </div>
  );
}

// Affiche qui est connecté, avec le bouton de déconnexion.
async function CurrentUser() {
  // 🟩 SDK NEON : lit le cookie et renvoie la session, avec l'utilisateur.
  // "data: session" renomme simplement "data" en "session".
  const { data: session } = await auth.getSession();
  // Personne n'est connecté : on n'affiche rien.
  if (!session?.user) return null;

  return (
    <div className="space-y-3">
      {/* Le nom et l'e-mail viennent de la session renvoyée par le SDK Neon. */}
      <p>
        Bonjour {session.user.name} ({session.user.email})
      </p>
      {/* Un clic envoie ce formulaire, qui lance signOut sur le serveur. */}
      <form action={signOut}>
        <Button type="submit" variant="outline">Se déconnecter</Button>
      </form>
    </div>
  );
}

// La page elle-même. Next.js affiche ce qui est exporté par "export default".
export default function Home() {
  return (
    <PageCard title="Mon espace">
      {/* Affiche « Chargement… », puis la personne connectée dès qu'elle est connue. */}
      <Suspense fallback={<p>Chargement…</p>}>
        <CurrentUser />
      </Suspense>
      {/* Même principe pour la base. Les deux parties se chargent séparément. */}
      <Suspense fallback={<p>Connexion en cours…</p>}>
        <NeonStatus />
      </Suspense>
    </PageCard>
  );
}
