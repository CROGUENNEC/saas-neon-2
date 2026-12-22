// ─────────────────────────────────────────────────────────────────────────────
// components/auth-form.tsx : LE FORMULAIRE D'INSCRIPTION ET DE CONNEXION
// S'exécute : dans le navigateur, car il réagit à ce que la personne fait.
// Utilisé par : app/inscription/page.tsx et app/connexion/page.tsx
// Aucun SDK Neon ici : le formulaire envoie ses champs au serveur, qui parle à Neon.
//
//   champs tapés  →  action (serveur)  →  🟩 Neon Auth
//   message d'erreur  ←  state.error  ←──────┘
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : ce fichier est aussi envoyé au navigateur.
"use client";

// React : relie un formulaire à une action du serveur.
import { useActionState } from "react";
// La forme de la réponse du serveur (erreur, nom, e-mail).
import type { FormState } from "@/app/actions";
// Les trois composants shadcn/ui du formulaire.
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Ce que chaque page doit donner à ce formulaire.
type Props = {
  // L'action du serveur à lancer : signUp ou signIn.
  action: (state: FormState, form: FormData) => Promise<FormState>;
  // Le texte du bouton.
  submitLabel: string;
  // Vrai pour l'inscription. Facultatif, à cause du "?".
  isSignUp?: boolean;
};

// Le même formulaire sert à l'inscription et à la connexion.
export function AuthForm({ action, submitLabel, isSignUp = false }: Props) {
  // state : la dernière réponse du serveur, avec le message d'erreur.
  // formAction : à donner au formulaire. pending : vrai pendant l'envoi.
  const [state, formAction, pending] = useActionState(action, { error: "" });

  return (
    <form action={formAction} className="space-y-6">
      {/* Le champ « Nom » n'apparaît que pour l'inscription. */}
      {isSignUp && (
        <div className="space-y-2">
          {/* htmlFor et id ont la même valeur : un clic sur le texte active le champ. */}
          <Label htmlFor="name">Nom</Label>
          {/* "name" est le nom lu par form.get("name") dans app/actions.ts. */}
          <Input id="name" name="name" autoComplete="name" defaultValue={state.name} required />
        </div>
      )}
      <div className="space-y-2">
        {/* L'e-mail. type="email" fait vérifier le format par le navigateur. */}
        <Label htmlFor="email">E-mail</Label>
        {/* defaultValue remet l'e-mail déjà tapé après une erreur. */}
        <Input id="email" name="email" type="email" autoComplete="email" defaultValue={state.email} required />
      </div>
      <div className="space-y-2">
        {/* Le mot de passe. type="password" masque ce qui est tapé. */}
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          name="password"
          type="password"
          // Aide le gestionnaire de mots de passe à proposer le bon.
          autoComplete={isSignUp ? "new-password" : "current-password"}
          // 8 caractères minimum, seulement pour l'inscription.
          minLength={isSignUp ? 8 : undefined}
          required
        />
      </div>
      {/* Le message d'erreur. "empty:hidden" le cache quand il est vide. */}
      <p role="alert" className="rounded-sm bg-destructive-soft px-4 py-3 text-destructive empty:hidden">{state.error}</p>
      {/* Le bouton est bloqué pendant l'envoi, pour éviter un double clic. */}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Un instant…" : submitLabel}
      </Button>
    </form>
  );
}
