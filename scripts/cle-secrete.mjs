// ─────────────────────────────────────────────────────────────────────────────
// scripts/cle-secrete.mjs : CRÉER LA CLÉ SECRÈTE DES COOKIES
// Lancé par : npm run cle-secrete, une seule fois par projet, après "neon deploy".
// Ce script n'utilise pas le SDK Neon. Il prépare la clé que le SDK lira ensuite
// dans lib/auth.ts.
// ─────────────────────────────────────────────────────────────────────────────

// Node.js : fabrique des données au hasard, impossibles à deviner.
import { randomBytes } from "node:crypto";
// Node.js : ajouter du texte, vérifier qu'un fichier existe, le lire.
import { appendFileSync, existsSync, readFileSync } from "node:fs";

// Le fichier à compléter et le nom de la variable.
const file = ".env.local";
const name = "NEON_AUTH_COOKIE_SECRET";

// Sans .env.local, on s'arrête : "neon deploy" doit passer avant.
if (!existsSync(file)) {
  console.error(`${file} n'existe pas encore. Lance d'abord : neon deploy`);
  process.exit(1);
}

// La clé existe déjà : on la garde, une seule suffit par projet.
if (new RegExp(`^${name}=`, "m").test(readFileSync(file, "utf8"))) {
  console.log(`${name} est déjà dans ${file}, rien à faire.`);
} else {
  // Sinon, on ajoute une clé de 32 octets au hasard à la fin du fichier.
  appendFileSync(file, `\n${name}="${randomBytes(32).toString("hex")}"\n`);
  console.log(`${name} a été ajoutée dans ${file}.`);
}
