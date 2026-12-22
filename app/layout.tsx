// ─────────────────────────────────────────────────────────────────────────────
// app/layout.tsx : LE CADRE COMMUN À TOUTES LES PAGES
// S'exécute : sur le serveur.
// Il ajoute l'en-tête, le pied de page, la police et les styles.
// Aucun SDK Neon ici : uniquement Next.js et du code du projet.
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : "Metadata" décrit l'onglet du navigateur. "type" = utile à TypeScript seulement.
import type { Metadata } from "next";
// Next.js : télécharge la police Google et la sert depuis ton propre site.
import { Inter } from "next/font/google";
// Next.js : Link change de page sans tout recharger.
import Link from "next/link";
// Le nom et la description de ton SaaS.
import { site } from "@/lib/site";
// Les couleurs et les styles de tout le site.
import "./globals.css";

// La police de tout le site.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Le titre de l'onglet et la description pour les moteurs de recherche.
export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

// "children" est la page demandée : connexion, inscription, accueil...
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // lang="fr" indique la langue aux navigateurs et aux lecteurs d'écran.
    // className rend la police disponible sur toute la page.
    <html
      lang="fr"
      className={`${inter.variable} h-full antialiased`}
    >
      {/* Une colonne haute comme l'écran : en-tête, page, pied de page. */}
      <body className="flex min-h-full flex-col">
        {/* L'en-tête blanc, avec le nom du site qui ramène à l'accueil. */}
        <header className="relative bg-card px-6 py-4 shadow-[0_9px_6px_-6px_rgb(0_0_0/0.16)]">
          <Link href="/" className="font-heading text-xl font-bold text-primary">
            {site.name}
          </Link>
        </header>
        {/* La page demandée s'affiche ici. */}
        {children}
        {/* Le pied de page foncé, avec son trait de couleur. */}
        <footer className="border-t-4 border-highlight bg-primary px-6 py-4 text-sm text-primary-foreground">
          {site.name}, propulsé par Next.js et Neon
        </footer>
      </body>
    </html>
  );
}
