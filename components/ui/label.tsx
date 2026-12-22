// ─────────────────────────────────────────────────────────────────────────────
// components/ui/label.tsx : LE TEXTE AU-DESSUS D'UN CHAMP
// Composant fourni par shadcn/ui, copié dans le projet. Tu peux le modifier.
// Aucun SDK Neon ici : uniquement de l'apparence.
// Les longues listes de mots sont des classes Tailwind : chaque mot est un petit style.
// ─────────────────────────────────────────────────────────────────────────────

// Next.js : ce composant est aussi envoyé au navigateur.
"use client"

// React : nécessaire pour les types du composant.
import * as React from "react"
// cn : assemble les classes Tailwind.
import { cn } from "cn"

// "...props" transmet le reste, comme htmlFor, qui relie le texte à son champ.
function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        // Les styles ajoutés par la page passent en dernier, donc ils gagnent.
        className
      )}
      {...props}
    />
  )
}

// Rend le texte utilisable ailleurs.
export { Label }
