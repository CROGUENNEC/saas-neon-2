// ─────────────────────────────────────────────────────────────────────────────
// app/actions.ts : S'INSCRIRE, SE CONNECTER, SE DÉCONNECTER
// S'exécute : sur le serveur, quand un formulaire est envoyé.
// Utilisé par : app/inscription, app/connexion et app/page.tsx
//
//   Formulaire  →  signUp / signIn / signOut  →  🟩 auth...  →  Neon Auth
//   Navigateur  ←  cookie de session + redirection  ←──────────────┘
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : toutes les fonctions exportées ici sont des "server actions".
// Le navigateur peut les appeler, mais leur code reste sur le serveur.
"use server";

// Next.js : redirect() envoie la personne vers une autre page.
import { redirect } from "next/navigation";
// Notre objet "auth", créé avec le SDK Neon dans lib/auth.ts.
import { auth } from "@/lib/auth";

// Ce que l'action renvoie au formulaire : une erreur, et les champs à réafficher.
// Le "?" veut dire « facultatif ». Le mot de passe n'est jamais renvoyé.
export type FormState = { error: string; name?: string; email?: string };

// Notre traduction : à gauche le code d'erreur du SDK Neon, à droite notre message.
const messages: Record<string, string> = {
  // Mauvais e-mail ou mauvais mot de passe (on ne précise pas lequel, par sécurité).
  invalid_credentials: "E-mail ou mot de passe incorrect.",
  // L'adresse est déjà utilisée.
  user_already_exists: "Un compte existe déjà avec cet e-mail.",
  // Mot de passe trop court ou trop long.
  weak_password: "Le mot de passe doit faire entre 8 et 128 caractères.",
  // Utile seulement si tu actives la vérification des e-mails dans Neon.
  email_not_confirmed: "Vérifie d'abord ton adresse e-mail.",
  // Trop de tentatives en peu de temps.
  over_request_rate_limit: "Trop d'essais. Attends un peu avant de réessayer.",
};

// Notre fonction : transforme une erreur du SDK Neon en phrase claire.
function toFrench(error: { code?: string; message?: string }) {
  // Le détail technique s'affiche dans le terminal, pas dans le navigateur.
  console.error("Erreur d'authentification :", error);
  // Neon renvoie parfois « e-mail déjà pris » sous un code plus général.
  if (error.message?.includes("already exists")) return messages.user_already_exists;
  // On cherche le code dans la liste. "??" donne une phrase de secours s'il est inconnu.
  return messages[error.code ?? ""] ?? "Une erreur est survenue. Réessaie.";
}

// ── INSCRIPTION ──────────────────────────────────────────────────────────────
// "_" est l'état précédent du formulaire : React le fournit, on ne s'en sert pas.
// "form" contient ce que la personne a tapé.
export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  // On lit chaque champ grâce à son attribut "name" dans le formulaire.
  const name = String(form.get("name"));
  const email = String(form.get("email"));
  const password = String(form.get("password"));

  // 🟩 SDK NEON : crée le compte, ouvre la session et pose le cookie.
  // "await" attend la réponse de Neon. "error" est vide si tout va bien.
  const { error } = await auth.signUp.email({ name, email, password });
  // En cas d'erreur, on renvoie le message et les champs, sans le mot de passe.
  if (error) return { error: toFrench(error), name, email };
  // Tout va bien : on va sur l'accueil.
  redirect("/");
}

// ── CONNEXION ────────────────────────────────────────────────────────────────
export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  // On lit l'e-mail et le mot de passe tapés.
  const email = String(form.get("email"));
  const password = String(form.get("password"));

  // 🟩 SDK NEON : vérifie le mot de passe, ouvre la session et pose le cookie.
  const { error } = await auth.signIn.email({ email, password });
  // Refusé : on renvoie le message au formulaire.
  if (error) return { error: toFrench(error), email };
  // Accepté : on va sur l'accueil.
  redirect("/");
}

// ── DÉCONNEXION ──────────────────────────────────────────────────────────────
export async function signOut() {
  // 🟩 SDK NEON : ferme la session chez Neon et supprime le cookie.
  const { error } = await auth.signOut();
  // Si Neon refuse, on affiche une erreur plutôt que de faire croire que c'est bon.
  if (error) throw new Error("La déconnexion a échoué.");
  // On affiche la page « Tu es bien déconnecté ».
  redirect("/deconnexion");
}
