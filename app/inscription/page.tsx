// ─────────────────────────────────────────────────────────────────────────────
// app/inscription/page.tsx : LA PAGE D'INSCRIPTION, à l'adresse "/inscription"
// Aucun SDK Neon ici : il est appelé plus loin, dans app/actions.ts.
//
//   cette page  →  AuthForm  →  signUp (app/actions.ts)  →  🟩 Neon Auth
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : Link change de page sans tout recharger.
import Link from "next/link";
// Notre action d'inscription, qui s'exécute sur le serveur.
import { signUp } from "@/app/actions";
// Notre formulaire, partagé avec la page de connexion.
import { AuthForm } from "@/components/auth-form";
// Notre carte centrée.
import { PageCard } from "@/components/page-card";

export default function SignUpPage() {
  return (
    <PageCard title="Inscription">
      {/* isSignUp ajoute le champ « Nom » et exige 8 caractères minimum. */}
      <AuthForm action={signUp} submitLabel="Créer mon compte" isSignUp />
      <p>
        {/* {" "} garde une espace avant le lien. */}
        Déjà un compte ?{" "}
        <Link href="/connexion" className="font-bold text-primary underline underline-offset-4 hover:text-primary-hover">Connecte-toi</Link>
      </p>
    </PageCard>
  );
}
