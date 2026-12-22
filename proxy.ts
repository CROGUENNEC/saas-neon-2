// ─────────────────────────────────────────────────────────────────────────────
// proxy.ts : LE VIGILE À L'ENTRÉE DU SITE
// S'exécute : sur le serveur, AVANT chaque page.
// Appelé par : Next.js, tout seul, parce que le fichier s'appelle proxy.ts.
//
//   Navigateur  →  🟩 proxy.ts  →  session valide ?  oui → la page demandée
//                                                    non → /connexion
// ─────────────────────────────────────────────────────────────────────────────

// Notre objet "auth", créé avec le SDK Neon dans lib/auth.ts.
import { auth } from "@/lib/auth";

// 🟩 SDK NEON : auth.middleware() fabrique le vigile. Il lit le cookie de session,
// vérifie qu'il est valide et le renouvelle quand c'est nécessaire.
export default auth.middleware({
  // 🟩 SDK NEON : où envoyer une personne qui n'est pas connectée.
  loginUrl: "/connexion",
  // 🟩 SDK NEON : les pages ouvertes à tous. Toutes les autres sont protégées.
  publicRoutes: ["/connexion", "/inscription", "/deconnexion"],
});

// Réglage de Next.js : sur quelles adresses le vigile travaille.
export const config = {
  // Partout, sauf les fichiers techniques (styles, scripts, images, icône).
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
