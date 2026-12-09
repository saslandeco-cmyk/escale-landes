# Landes Stays — plateforme de réservation dans les Landes

Prototype Next.js moderne, responsive et prêt à ouvrir dans VS Code.

## Fonctionnalités incluses
- Page d'accueil avec moteur de recherche (destination, dates, voyageurs).
- Catalogue de logements avec filtres par type et budget.
- Fiches détaillées avec galerie, équipements, avis et disponibilité simulée.
- Formulaire de réservation avec calcul automatique du prix.
- Favoris côté navigateur (localStorage).
- Interface responsive et navigation mobile.
- Données de démonstration centralisées dans `lib/properties.ts`.

## Installation
Prérequis : Node.js 20.9+ et npm.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000

## Structure
- `app/` : pages App Router et styles
- `components/` : composants réutilisables
- `lib/` : données et fonctions métier

## Important avant mise en production
Ce projet est un MVP front-end avec données fictives. Le formulaire simule une demande de réservation : il ne débite aucun paiement et ne bloque pas réellement les calendriers.

Pour une plateforme exploitable, prévoir ensuite :
1. PostgreSQL + Prisma (comptes, logements, tarifs, disponibilités, réservations).
2. Authentification sécurisée (Auth.js ou Clerk).
3. Paiements Stripe Connect si plusieurs hébergeurs encaissent directement.
4. Calendriers synchronisés (iCal/API), règles d'annulation et gestion des cautions.
5. Emails transactionnels, modération des annonces, espace propriétaire et back-office.
6. RGPD, CGV, médiation, assurance, fiscalité et conformité des paiements.

## Personnalisation
Modifier les logements dans `lib/properties.ts`. Les photos utilisent des images distantes Unsplash pour la démonstration.
