# Landes Stays — plateforme de réservation en Nouvelle-Aquitaine

Marketplace de réservation (type Booking.com) construite avec Next.js. Plusieurs hébergeurs peuvent créer un compte, publier leurs logements et gérer leurs réservations ; les voyageurs créent un compte pour réserver.

## Fonctionnalités incluses
- Page d'accueil avec moteur de recherche (destination, dates, voyageurs).
- Catalogue de logements avec filtres par type et budget, alimenté par une vraie base de données.
- Fiches détaillées avec galerie, équipements, avis, et calendrier de disponibilité réel (les dates déjà réservées sont bloquées).
- Comptes voyageur et hôte (inscription/connexion par email + mot de passe, session sécurisée).
- Réservation réelle : un voyageur connecté envoie une demande, stockée en base avec le statut "en attente", "confirmée" ou "refusée".
- Espace hôte (`/hote`) : gestion des logements (création, modification) et des réservations reçues (confirmer/refuser).
- Synchronisation calendrier iCal (export + import Beds24/Airbnb/Booking.com) pour éviter les doubles réservations entre plateformes.
- Espace voyageur (`/compte`) : historique des réservations, annulation d'une demande en attente.
- Back-office admin (`/admin`) : gestion complète de tous les logements, utilisateurs et réservations (création, modification, suspension, suppression).
- Favoris côté navigateur (localStorage).
- Interface responsive et navigation mobile.

## Installation
Prérequis : Node.js 20.9+, npm, une base PostgreSQL et un espace de stockage Vercel Blob (voir ci-dessous).

```bash
npm install
cp .env.example .env   # renseigner DATABASE_URL, AUTH_SECRET et BLOB_READ_WRITE_TOKEN
npm run db:push
npm run db:seed
npm run dev
```

Ouvrir http://localhost:3000

### Comptes de démonstration (créés par `npm run db:seed`)
- Hôte : `hote.demo@escalelandes.fr` / `motdepasse123`
- Voyageur : `voyageur.demo@escalelandes.fr` / `motdepasse123`
- Admin : `admin.demo@escalelandes.fr` / `motdepasse123`

## Structure
- `app/` : pages App Router, styles et server actions
- `components/` : composants réutilisables
- `lib/` : accès aux données (Prisma), authentification, règles métier
- `prisma/` : schéma de base de données et script de seed

## Base de données (PostgreSQL)
Le projet utilise PostgreSQL via Prisma (driver adapter `@prisma/adapter-pg`). Vercel ne fournissant pas de disque persistant pour une base SQLite locale, il faut une base Postgres hébergée.

**Sur Vercel** : onglet *Storage* du projet → *Create Database* → *Postgres* (intégration Neon, gratuite). Vercel ajoute automatiquement la variable d'environnement `DATABASE_URL` au projet.

**En local** : copier cette même chaîne de connexion dans `.env` (`DATABASE_URL=...`), ou utiliser `vercel env pull .env` si la CLI Vercel est installée et liée au projet.

- `npm run db:push` : applique le schéma `prisma/schema.prisma` à la base.
- `npm run db:seed` : (ré)initialise les comptes et logements de démonstration.

## Photos des logements (Vercel Blob)
Les hôtes téléversent leurs photos (photo principale + galerie, 15 maximum) directement depuis `/hote`, stockées via Vercel Blob (`@vercel/blob`).

**Sur Vercel** : onglet *Storage* du projet → *Create Database* → *Blob*. Vercel ajoute automatiquement la variable `BLOB_READ_WRITE_TOKEN`.

**En local** : copier cette même valeur dans `.env` (`BLOB_READ_WRITE_TOKEN=...`).

## Synchronisation calendrier (iCal, Beds24, Airbnb, Booking.com)
Chaque logement expose une URL d'export iCal (`/api/ical/{id}`, visible et copiable depuis la page de modification du logement dans `/hote`) listant ses réservations en attente/confirmées. À coller dans les réglages d'import iCal de Beds24, Airbnb ou Booking.com pour qu'ils bloquent ces dates automatiquement.

Dans l'autre sens, l'hôte peut coller des URLs d'export iCal externes (une par ligne) sur cette même page : un bouton "Synchroniser maintenant" récupère immédiatement ces calendriers et bloque les dates correspondantes sur Escale Landes (overlap vérifié aussi bien côté formulaire que côté serveur).

Une synchronisation automatique tourne aussi en tâche de fond via un cron Vercel (`vercel.json`, tous les jours à 4h) qui appelle `/api/ical/sync` pour tous les logements ayant des URLs importées. En option, définir `CRON_SECRET` (même valeur côté Vercel et dans l'en-tête `Authorization: Bearer ...`) pour protéger cette route contre les appels non désirés.

## Back-office admin (`/admin`)
Réservé au rôle `ADMIN` (non auto-attribuable depuis l'inscription publique — un compte admin ne peut être créé que directement en base ou via `prisma/seed.ts`, comme le compte `admin.demo@escalelandes.fr`).

- `/admin/logements` : tous les logements de la plateforme, quel que soit l'hôte. Créer (au nom d'un hôte existant), modifier, **suspendre** (masqué du site public mais visible par l'hôte et l'admin) ou **supprimer** définitivement (supprime aussi ses réservations).
- `/admin/utilisateurs` : tous les comptes. Changer de rôle (hôte ↔ voyageur), suspendre (bloque la connexion avec un message explicite) ou supprimer (cascade sur ses logements/réservations). Un admin ne peut pas s'auto-suspendre, s'auto-supprimer, ni agir sur un autre compte admin depuis cette interface.
- `/admin/reservations` : toutes les réservations, confirmer/refuser/supprimer sans passer par l'hôte concerné.

## Important avant mise en production
Le paiement reste simulé : une réservation crée une demande "en attente", confirmée manuellement par l'hôte — aucun débit n'est effectué.

Pour une mise en production, prévoir ensuite :
1. Paiements Stripe Connect si plusieurs hébergeurs encaissent directement.
2. Règles d'annulation et gestion des cautions.
3. Emails transactionnels, modération des annonces, back-office admin.
4. RGPD, CGV, médiation, assurance, fiscalité et conformité des paiements.

## Personnalisation
Les logements de démonstration sont définis dans `prisma/seed.ts`. En usage réel, les hôtes créent et modifient leurs logements depuis `/hote`.
