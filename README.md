# TLBP SAS - Site Web Frontend

Site web professionnel et moderne pour TLBP SAS (Trade Logistics and Business Partners), une entreprise togolaise multi-sectorielle.

## Présentation

TLBP SAS opère dans plusieurs secteurs d'activité :
- Commerce général et e-commerce
- Export-Import
- Transport & Logistique
- Agroalimentaire et agro-industrie
- BTP (Bâtiment et Travaux Publics)
- Élevage & Aquaculture
- Représentation commerciale

## Technologies Utilisées

- **Framework**: Next.js 13.5.1 avec App Router
- **Langage**: TypeScript
- **Styling**: TailwindCSS
- **Composants UI**: Shadcn/UI
- **Animations**: Framer Motion
- **État Global**: Zustand
- **Icônes**: Lucide React
- **Typographie**: Inter (Google Fonts)

## Structure du Projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── commerce/          # E-commerce
│   ├── cart/              # Panier d'achat
│   ├── services/          # Services
│   ├── contact/           # Contact
│   └── blog/              # Blog et actualités
├── components/            # Composants réutilisables
│   ├── Header.tsx         # En-tête avec navigation
│   ├── Footer.tsx         # Pied de page
│   ├── Hero.tsx           # Section hero
│   ├── ProductCard.tsx    # Carte produit
│   ├── ServiceCard.tsx    # Carte service
│   └── WhatsAppButton.tsx # Bouton WhatsApp flottant
├── lib/
│   ├── mock-data.ts       # Données simulées
│   ├── store.ts           # État global (Zustand)
│   └── utils.ts           # Utilitaires
└── components/ui/         # Composants Shadcn/UI
```

## Fonctionnalités

### Frontend Only (Pas de Backend)

Ce projet est entièrement frontend. Toutes les fonctionnalités sont simulées :

- ✅ Catalogue de produits avec filtres et recherche
- ✅ Panier d'achat fonctionnel (état local)
- ✅ Formulaires de contact (soumission simulée)
- ✅ Système multilingue (FR/EN)
- ✅ Animations fluides avec Framer Motion
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Navigation fluide entre les pages
- ✅ Bouton WhatsApp Business flottant

### Pages Principales

1. **Accueil** (`/`)
   - Hero section animée
   - Présentation des services
   - Produits phares
   - Témoignages clients
   - Partenaires
   - Call-to-action

2. **Services** (`/services`)
   - Liste détaillée des services
   - Avantages de TLBP SAS
   - Processus de travail
   - Call-to-action

3. **E-commerce** (`/commerce`)
   - Catalogue de produits
   - Recherche et filtres dynamiques
   - Catégories
   - Ajout au panier

4. **Panier** (`/cart`)
   - Liste des articles
   - Gestion des quantités
   - Calcul du total
   - Simulation de commande

5. **Contact** (`/contact`)
   - Formulaire de contact
   - Informations de contact
   - Carte Google Maps
   - Horaires d'ouverture

6. **Blog** (`/blog`)
   - Articles d'actualité
   - Catégories
   - Auteurs et dates

## Installation et Lancement

### Prérequis

- Node.js 18+ installé
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install
```

### Lancement en mode développement

```bash
npm run dev
```

Le site sera accessible à l'adresse : `http://localhost:3000`

### Build de production

```bash
npm run build
npm start
```

## Design et Style

### Palette de Couleurs

- **Primaire**: Bleu (#2563EB - #1E40AF)
- **Secondaire**: Blanc (#FFFFFF)
- **Accents**: Gris clair et touches dorées subtiles

### Caractéristiques du Design

- Design corporate professionnel
- Animations fluides et subtiles
- Composants modernes (cards, modals, gradients)
- Images professionnelles de Pexels
- Navigation intuitive
- Micro-interactions au survol

## Données Simulées

Toutes les données sont stockées dans `lib/mock-data.ts` :

- 8 produits (agroalimentaire, commerce, élevage)
- 6 services principaux
- 3 témoignages clients
- 3 articles de blog
- 6 partenaires internationaux
- Traductions FR/EN

## État de l'Application

Le projet utilise Zustand pour gérer :

- **Panier d'achat** : Articles, quantités, total
- **Langue** : Français ou Anglais

## Responsive Design

Le site est entièrement responsive avec des breakpoints adaptés :

- Mobile : < 768px
- Tablette : 768px - 1024px
- Desktop : > 1024px

## Animations

Framer Motion est utilisé pour :

- Animations au scroll (fade-in, slide-up)
- Transitions de page
- Hover effects
- Micro-interactions

## Prochaines Étapes (Backend)

Pour transformer ce frontend en application complète :

1. Connecter à une API backend (Node.js, Laravel, etc.)
2. Intégrer une base de données
3. Implémenter l'authentification
4. Ajouter un système de paiement (Stripe, PayPal)
5. Mettre en place un CMS pour le blog
6. Implémenter l'envoi d'emails
7. Ajouter un tableau de bord administrateur

## Support

Pour toute question ou assistance :

- Email : contact@tlbp-sas.com
- Téléphone : +228 XX XX XX XX
- WhatsApp : Disponible via le bouton flottant

---

**TLBP SAS** - Trade Logistics and Business Partners
Votre partenaire de confiance au Togo
