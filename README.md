# Landes Stays — plateforme de réservation dans les Landes

Marketplace de réservation (type Booking.com) construite avec Next.js. Plusieurs hébergeurs peuvent créer un compte, publier leurs logements et gérer leurs réservations ; les voyageurs créent un compte pour réserver.

## Fonctionnalités incluses
- Page d'accueil avec moteur de recherche (destination, dates, voyageurs).
- Catalogue de logements avec filtres par type et budget, alimenté par une vraie base de données.
- Fiches détaillées avec galerie, équipements, avis, et calendrier de disponibilité réel (les dates déjà réservées sont bloquées).
- Comptes voyageur et hôte (inscription/connexion par email + mot de passe, session sécurisée).
- Réservation réelle : un voyageur connecté envoie une demande, stockée en base avec le statut "en attente", "confirmée" ou "refusée".
- Espace hôte (`/hote`) : gestion des logements (création, modification) et des réservations reçues (confirmer/refuser).
- Espace voyageur (`/compte`) : historique des réservations, annulation d'une demande en attente.
- Favoris côté navigateur (localStorage).
- Interface responsive et navigation mobile.

## Installation
Prérequis : Node.js 20.9+ et npm.

```bash
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

Ouvrir http://localhost:3000

### Comptes de démonstration (créés par `npm run db:seed`)
- Hôte : `hote.demo@escalelandes.fr` / `motdepasse123`
- Voyageur : `voyageur.demo@escalelandes.fr` / `motdepasse123`

## Structure
- `app/` : pages App Router, styles et server actions
- `components/` : composants réutilisables
- `lib/` : accès aux données (Prisma), authentification, règles métier
- `prisma/` : schéma de base de données et script de seed

## Base de données
SQLite via Prisma, intégrée au projet (pas de service externe à configurer). Le fichier `dev.db` est généré localement par `npm run db:push` et n'est pas versionné.

- `npm run db:push` : applique le schéma `prisma/schema.prisma` à la base locale.
- `npm run db:seed` : réinitialise les comptes et logements de démonstration.

## Important avant mise en production
Le paiement reste simulé : une réservation crée une demande "en attente", confirmée manuellement par l'hôte — aucun débit n'est effectué.

Pour une mise en production, prévoir ensuite :
1. PostgreSQL (au lieu de SQLite) pour un usage multi-instances/serverless.
2. Paiements Stripe Connect si plusieurs hébergeurs encaissent directement.
3. Calendriers synchronisés (iCal/API), règles d'annulation et gestion des cautions.
4. Emails transactionnels, modération des annonces, back-office admin.
5. RGPD, CGV, médiation, assurance, fiscalité et conformité des paiements.

## Personnalisation
Les logements de démonstration sont définis dans `prisma/seed.ts`. En usage réel, les hôtes créent et modifient leurs logements depuis `/hote`.
