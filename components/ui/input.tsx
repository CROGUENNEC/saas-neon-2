// ─────────────────────────────────────────────────────────────────────────────
// components/ui/input.tsx : LE CHAMP DE SAISIE
// Composant fourni par shadcn/ui, copié dans le projet. Tu peux le modifier.
// Aucun SDK Neon ici : uniquement de l'apparence.
// Les longues listes de mots sont des classes Tailwind : chaque mot est un petit style.
// ─────────────────────────────────────────────────────────────────────────────

// React : nécessaire pour les types du composant.
import * as React from "react"
// Base UI : un champ sans style, mais accessible.
import { Input as InputPrimitive } from "@base-ui/react/input"
// cn : assemble les classes Tailwind.
import { cn } from "cn"

// className permet d'ajouter des styles. "...props" transmet le reste (id, name...).
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        // "focus-visible:..." règle le halo affiché quand on clique dans le champ.
        "h-11 w-full min-w-0 rounded-lg border border-input bg-card px-3 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-highlight focus-visible:ring-3 focus-visible:ring-highlight/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        // Les styles ajoutés par la page passent en dernier, donc ils gagnent.
        className
      )}
      {...props}
    />
  )
}

// Rend le champ utilisable ailleurs.
export { Input }
