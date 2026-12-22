// ─────────────────────────────────────────────────────────────────────────────
// components/ui/button.tsx : LE BOUTON
// Composant fourni par shadcn/ui, copié dans le projet. Tu peux le modifier.
// Aucun SDK Neon ici : uniquement de l'apparence.
// Les longues listes de mots sont des classes Tailwind : chaque mot est un petit style.
// ─────────────────────────────────────────────────────────────────────────────

// Base UI : un bouton sans style, mais accessible (clavier, lecteur d'écran).
import { Button as ButtonPrimitive } from "@base-ui/react/button"
// cva : range les styles par variante (plein, contour...) et par taille.
import { cva, type VariantProps } from "class-variance-authority"
// cn : assemble les classes Tailwind.
import { cn } from "cn"

// Tous les styles possibles du bouton.
const buttonVariants = cva(
  // Les styles communs à tous les boutons.
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-base font-bold whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      // variant : l'apparence.
      variant: {
        // Le bouton principal, plein.
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        // Le bouton avec un simple contour, comme « Se déconnecter ».
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        // Un bouton plus discret.
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        // Un bouton sans fond, visible au survol.
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        // Un bouton rouge, pour une action dangereuse.
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        // Un bouton qui ressemble à un lien.
        link: "text-primary underline-offset-4 hover:underline",
      },
      // size : la taille. "default" est celle des boutons actuels du site.
      size: {
        default:
          "h-10.5 gap-2 px-4 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        // Les tailles carrées, pour un bouton qui ne contient qu'une icône.
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    // Utilisé quand on ne précise rien.
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Le composant. "...props" transmet le reste : type, disabled, onClick...
function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

// Rend le bouton et ses styles utilisables ailleurs.
export { Button, buttonVariants }
