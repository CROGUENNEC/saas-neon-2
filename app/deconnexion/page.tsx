// ─────────────────────────────────────────────────────────────────────────────
// app/deconnexion/page.tsx : LE MESSAGE D'AU REVOIR, à l'adresse "/deconnexion"
// Cette page affiche seulement un texte. La vraie déconnexion a déjà eu lieu,
// dans signOut (app/actions.ts), avec le 🟩 SDK Neon.
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : Link change de page sans tout recharger.
import Link from "next/link";
// Notre carte centrée.
import { PageCard } from "@/components/page-card";

export default function SignedOutPage() {
  return (
    <PageCard title="Déconnexion">
      <p>Tu es bien déconnecté. À bientôt !</p>
      <p>
        {/* Un simple lien vers la page de connexion. */}
        <Link href="/connexion" className="font-bold text-primary underline underline-offset-4 hover:text-primary-hover">Se reconnecter</Link>
      </p>
    </PageCard>
  );
}
