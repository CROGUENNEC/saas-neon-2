// ─────────────────────────────────────────────────────────────────────────────
// components/page-card.tsx : LA CARTE BLANCHE CENTRÉE
// S'exécute : sur le serveur.
// Utilisé par : toutes les pages.
// Aucun SDK Neon ici : uniquement de la mise en page avec shadcn/ui.
// ─────────────────────────────────────────────────────────────────────────────

// Les morceaux de carte de shadcn/ui.
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Le cadre commun à toutes les pages : une carte centrée avec un titre.
export function PageCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    // Centre la carte dans l'espace libre entre l'en-tête et le pied de page.
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      {/* La carte : largeur limitée, bordure fine et ombre légère. */}
      <Card className="w-full max-w-md rounded-lg border text-base shadow-[0_4px_25px_rgb(0_0_0/0.1)] ring-0 [--card-spacing:--spacing(6)]">
        <CardHeader>
          {/* Le titre, avec son trait de couleur à gauche. */}
          <CardTitle className="border-l-4 border-highlight pl-3 text-xl font-bold text-primary">
            {title}
          </CardTitle>
        </CardHeader>
        {/* "children" est ce que chaque page met dans la carte. */}
        <CardContent className="space-y-6">{children}</CardContent>
      </Card>
    </main>
  );
}
