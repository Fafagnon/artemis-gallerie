# Artemis Galerie

Site vitrine et back-office de la **Galerie Artemis**, espace dédié à la création contemporaine africaine, situé dans le quartier de Forever à Lomé (Togo).

Production : https://www.gallerie-artemis.com

## Le site

- Page d'accueil : photo de la galerie en plein écran, sections « Qui sommes-nous ? » et « Notre vision », artistes à la une, collection complète avec filtres par discipline et par artiste (8 œuvres par page), informations de visite.
- Pages artistes : répertoire et profil de chaque artiste avec ses œuvres.
- Pages œuvres : photo en grand avec visionneuse plein écran, cartel (artiste, titre, technique, dimensions), description, bouton de contact WhatsApp pré-rempli, partage du lien, œuvres du même artiste, navigation œuvre précédente / suivante.
- Bilingue français / anglais, bascule instantanée sans rechargement.
- Référencement : titres et descriptions uniques par page, sitemap, robots.txt, données structurées, fichier `llms.txt` pour les assistants IA.
- Aucun prix et aucun statut de vente ne sont affichés : les demandes passent par WhatsApp.

## Le back-office

Accessible sur `/admin`, protégé par mot de passe :

- Tableau de bord : nombre d'œuvres et d'artistes, derniers tableaux répertoriés.
- Œuvres : ajout, modification, suppression, recherche et filtre par artiste. Titres et descriptions bilingues, technique, dimensions, année, photo téléversée directement (les grandes photos sont compressées automatiquement dans le navigateur avant l'envoi).
- Artistes : ajout, modification, suppression, biographie bilingue, photo.
- Messages : demandes reçues via le formulaire de contact.
- Sécurité : changement du mot de passe administrateur.

## Stack technique

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS, polices Archivo et Newsreader
- Supabase (PostgreSQL + stockage des images) en production
- Hébergement Vercel

## Démarrage en local

Prérequis : Node.js 18 ou plus, npm.

```bash
npm install
cp .env.local.example .env.local   # puis remplir les valeurs
npm run dev
```

Le site est alors sur http://localhost:3000 et le back-office sur http://localhost:3000/admin.

Sans variables Supabase, le site fonctionne avec les données de démonstration de `data/artemis-data.json`. En production, les données vivent dans Supabase.

Autres commandes :

```bash
npm run build       # build de production
npm run start       # serveur de production
npm run typecheck   # vérification TypeScript
```

## Variables d'environnement

À définir dans `.env.local` en local, et dans les réglages du projet Vercel en production. Voir `.env.local.example`.

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique (anon) du projet Supabase |
| `ADMIN_PASSWORD` | Mot de passe du back-office, obligatoire : sans elle, le back-office reste verrouillé, il n'y a aucun mot de passe par défaut dans le code. Une fois le mot de passe changé depuis le back-office, seul le nouveau mot de passe est accepté. |

## Structure du projet

```
app/            Pages et routes API (accueil, artistes, œuvres, admin, sitemap, llms.txt)
components/     Composants d'interface (hero, présentation, collection, navigation, pied de page...)
context/        Bascule de langue FR / EN
lib/            Accès aux données, authentification admin, envoi d'images, SEO
types/          Types partagés (artiste, œuvre)
data/           Données de démonstration locales
public/         Images du site (photo du hero en deux formats, logo, œuvres de démonstration)
supabase-schema.sql   Schéma complet de la base de données
middleware.ts   Protection des routes /admin et des écritures API
```

## Base de données

Le schéma complet est dans `supabase-schema.sql` : tables `artists`, `artworks`, `admin_settings`, `contact_messages`, avec les politiques d'accès. Pour recréer la base sur un nouveau projet Supabase, exécuter ce fichier dans l'éditeur SQL de Supabase, créer un bucket de stockage public nommé `artworks` pour les photos téléversées, puis renseigner les variables d'environnement.

Note : les colonnes `price`, `status` et `featured_in_hero` de la table `artworks` sont conservées mais dormantes. Le site ne les affiche ni ne les gère plus ; elles peuvent être réactivées ou supprimées plus tard sans impact sur le reste.

## Déploiement

Le site est déployé sur Vercel depuis la branche `main` du dépôt GitHub : chaque fusion sur `main` déclenche un redéploiement automatique. Les variables d'environnement de production se règlent dans Vercel, onglet Settings puis Environment Variables, pour les environnements Production et Preview.

## Points d'attention pour la maintenance

- Photo du hero : deux fichiers dans `public/`, `hero-galerie.jpg` (format vertical, téléphones) et `hero-galerie-large.jpg` (format paysage 16:9, écrans d'ordinateur). Pour changer la photo, remplacer les deux fichiers en gardant ces noms et ces formats.
- Mot de passe admin : le définir via `ADMIN_PASSWORD` sur Vercel, puis le changer depuis le back-office (section Sécurité) lors de la remise du site.
- Images des œuvres : téléversées depuis le back-office vers le bucket Supabase `artworks`. Les photos de plus de 4 Mo sont compressées automatiquement avant l'envoi.
