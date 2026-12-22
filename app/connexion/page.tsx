// ─────────────────────────────────────────────────────────────────────────────
// app/connexion/page.tsx : LA PAGE DE CONNEXION, à l'adresse "/connexion"
// Le nom du dossier donne l'adresse : c'est la règle de Next.js.
// Aucun SDK Neon ici : il est appelé plus loin, dans app/actions.ts.
//
//   cette page  →  AuthForm  →  signIn (app/actions.ts)  →  🟩 Neon Auth
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : Link change de page sans tout recharger.
import Link from "next/link";
// Notre action de connexion, qui s'exécute sur le serveur.
import { signIn } from "@/app/actions";
// Notre formulaire, partagé avec la page d'inscription.
import { AuthForm } from "@/components/auth-form";
// Notre carte centrée.
import { PageCard } from "@/components/page-card";

export default function SignInPage() {
  return (
    <PageCard title="Connexion">
      {/* On donne au formulaire l'action à lancer et le texte du bouton. */}
      <AuthForm action={signIn} submitLabel="Se connecter" />
      <p>
        {/* {" "} garde une espace avant le lien. */}
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="font-bold text-primary underline underline-offset-4 hover:text-primary-hover">Inscris-toi</Link>
      </p>
    </PageCard>
  );
}
