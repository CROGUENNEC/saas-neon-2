# Modèle de SaaS

Un point de départ pour créer un SaaS : Next.js, TypeScript, Tailwind CSS, shadcn/ui et une base Neon, avec l'inscription, la connexion et la déconnexion déjà faites.

## Créer un nouveau SaaS à partir de ce modèle

Il te faut [Node.js](https://nodejs.org) (version 22 ou plus récente), Git et l'outil Neon (`npm i -g neon@latest`).

### 1. Copier le code

Sur la page GitHub du modèle, clique sur **Use this template**, puis **Create a new repository**. Récupère ensuite ta copie sur ton PC, en remplaçant le nom et l'adresse :

```
git clone https://github.com/TON-COMPTE/mon-nouveau-saas
cd mon-nouveau-saas
npm install
```

### 2. Créer sa base Neon

```
neon login
neon link
neon deploy
```

- `neon link` te demande quel projet utiliser : choisis **Create new project**, puis un nom et une région.
- `neon deploy` lit `neon.ts`, active l'authentification et écrit les accès dans `.env.local`.

Prends toujours un nouveau projet Neon. Avec la base d'un autre SaaS, les comptes des deux sites seraient mélangés. `neon init` n'est pas utile ici : le modèle contient déjà `neon.ts`.

### 3. Ajouter la clé secrète

```
npm run cle-secrete
```

Cette commande ajoute `NEON_AUTH_COOKIE_SECRET` dans `.env.local`. Elle est différente pour chaque projet.

### 4. Lancer le site

```
npm run dev
```

Ouvre l'adresse affichée après `Local:`, en général http://localhost:3000.

### 5. Le personnaliser

| Quoi | Où |
| --- | --- |
| Le nom et la description | `lib/site.ts` |
| Les couleurs et les arrondis | `app/globals.css`, dans `:root` |
| La police | `app/layout.tsx` |
| L'icône de l'onglet | `app/favicon.ico` |
| La page d'accueil | `app/page.tsx` |
| Le nom technique (facultatif) | `package.json`, à la ligne `name` |

Pour ajouter un composant shadcn/ui : `npx shadcn@latest add dialog`

### 6. Avant de mettre le site en ligne

- Chez ton hébergeur, ajoute `DATABASE_URL`, `NEON_AUTH_BASE_URL` et `NEON_AUTH_COOKIE_SECRET`.
- Dans la console Neon, ajoute l'adresse de ton site aux domaines autorisés de l'authentification. Sans cela, la connexion échoue avec l'erreur `Invalid origin`.

## Lire le code

Chaque fichier commence par un en-tête : où il s'exécute, à quoi il sert et qui l'utilise. Les lignes qui utilisent un outil de Neon portent le repère **🟩 SDK NEON**. Dans VS Code, cherche `SDK NEON` avec Ctrl + Maj + F pour toutes les retrouver.

Commence par `lib/db.ts`, puis `lib/auth.ts`, `app/actions.ts`, `proxy.ts` et `app/page.tsx`.

| Paquet Neon | Fichier | Ce qu'il fait |
| --- | --- | --- |
| `@neondatabase/serverless` | `lib/db.ts`, puis `app/page.tsx` | Envoie les requêtes SQL à la base |
| `@neon/auth` | `lib/auth.ts`, puis `app/actions.ts`, `proxy.ts`, `app/page.tsx` | Gère les comptes et les sessions |
| `@neon/config` | `neon.ts` | Décrit les services à activer |
| `@neon/env` | aucun | Installé par `neon init`, pas utilisé dans le code |

Les fichiers `.json` n'ont pas de commentaires, car ce format ne les prévoit pas :

- `package.json` : le nom du projet, les commandes `npm run` et la liste des paquets ;
- `package-lock.json` : la version exacte de chaque paquet, écrite par npm ;
- `tsconfig.json` : les réglages de TypeScript, dont le raccourci `@/` pour la racine du projet ;
- `components.json` : les réglages de shadcn/ui.

## Comment marche la base de données

1. `app/page.tsx` appelle `getSql()`, défini dans `lib/db.ts`.
2. `lib/db.ts` lit `DATABASE_URL`, l'adresse secrète de ta base.
3. La requête SQL part du serveur vers Neon, et Neon renvoie des lignes.
4. Le serveur fabrique la page. Le navigateur ne voit jamais le mot de passe de la base.

## Comment marche la connexion d'un utilisateur

1. Le formulaire envoie l'e-mail et le mot de passe au serveur (`app/actions.ts`).
2. Le serveur les transmet à Neon Auth (`lib/auth.ts`), qui vérifie et ouvre une session.
3. Le navigateur reçoit un cookie : c'est son badge d'entrée.
4. Avant chaque page, `proxy.ts` contrôle ce badge. Sans badge valide, on va sur `/connexion`.
5. La déconnexion ferme la session et supprime le cookie.

Les comptes sont rangés dans ta base Neon, dans le schéma `neon_auth`.

Toute nouvelle page est réservée aux personnes connectées. Pour en ouvrir une à tout le monde, ajoute son adresse à `publicRoutes` dans `proxy.ts`.
