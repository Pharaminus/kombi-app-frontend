# Site E-commerce - Frontend React

## 🎯 Vue d'ensemble

Ce projet est un frontend e-commerce moderne construit avec **React**, **TypeScript**, **Vite**, et **Tailwind CSS**. Il est conçu pour s'intégrer parfaitement avec un backend **Django REST Framework**.

## 🏗️ Architecture

### Frontend Stack
- **React 18** + **TypeScript** pour une expérience type-safe
- **Vite** pour un développement ultra-rapide
- **Tailwind CSS** + **shadcn/ui** pour un design moderne et cohérent
- **React Router** pour la navigation
- **TanStack Query** pour la gestion des données et cache
- **Zustand** pour la gestion d'état globale
- **Axios** pour les appels API

### Structure du projet
```
src/
├── components/        # Composants UI réutilisables
│   ├── layout/       # Header, Footer
│   ├── products/     # ProductCard, etc.
│   └── ui/           # shadcn/ui components
├── pages/            # Pages de l'application
├── hooks/            # Custom hooks (useAuth, useCart)
├── services/         # Services API pour Django
│   └── api/          # Endpoints organisés par entité
├── types/            # Types TypeScript
└── lib/              # Utilitaires et config
```

## 🔧 Configuration

### Variables d'environnement
Copiez `.env.example` vers `.env` et configurez :
```bash
VITE_API_URL=http://localhost:8000/api
```

### Développement
```bash
npm install
npm run dev
```

Le serveur démarre sur **http://localhost:5000**

## 🔗 Intégration Django

### Services API disponibles
Le frontend communique avec Django via des services API centralisés :

- **Auth** (`src/services/api/auth.ts`) - Authentification JWT
- **Products** - Gestion des produits et recherche
- **Cart** - Panier d'achat en temps réel
- **Orders** - Commandes et suivi
- **Wishlist** - Liste de souhaits
- **Reviews** - Avis et évaluations
- **Notifications** - Système de notifications

### Authentification
- Token JWT stocké dans localStorage
- Auto-refresh des tokens
- Redirection automatique vers /login si non authentifié

### Hooks personnalisés
```typescript
// Authentification
const { user, login, logout, isAuthenticated } = useAuth();

// Panier
const { cart, addItem, updateQuantity, removeItem } = useCart();
```

## 📱 Pages implémentées

- `/` - Page d'accueil
- `/home` - Page principale après connexion
- `/login` - Connexion
- `/register` - Inscription
- `/verify` - Vérification email
- `/products` - Catalogue produits
- `/products/:id` - Détail produit
- `/cart` - Panier
- `/wishlist` - Liste de souhaits
- `/orders` - Historique commandes
- `/orders/:id` - Détail commande
- `/orders/:id/tracking` - Suivi colis
- `/orders/:id/review` - Laisser un avis
- `/payment` - Paiement
- `/profile` - Profil utilisateur
- `/seller/:name` - Profil vendeur
- `/recently-viewed` - Produits récemment consultés
- `/returns` - Retours et remboursements
- `/signalement` - Signaler un problème

## 🎨 Design System

Le projet utilise **shadcn/ui** qui fournit :
- Composants accessibles (ARIA)
- Thème personnalisable
- Support du dark mode
- Animations fluides

## 🚀 Fonctionnalités

### ✅ Implémentées (Frontend)
- Navigation complète avec React Router
- Structure de pages e-commerce complète
- Services API prêts pour Django REST Framework + SimpleJWT
- Gestion d'état avec Zustand (auth, cart)
- Types TypeScript complets et cohérents
- Composants UI modernes et réutilisables :
  - SearchBar avec autocomplete
  - ProductFilters (catégories, prix, rating, disponibilité)
  - QuickView pour aperçu rapide des produits
  - EmptyState pour états vides élégants
  - SkeletonLoader pour états de chargement
  - ProductRating pour affichage des notes
- Authentification JWT avec refresh automatique
- Gestion du panier en temps réel
- Pages de commandes et suivi

### À implémenter (Backend Django)
- Modèles de données (Product, Order, Cart, User, etc.)
- Endpoints API REST (voir INTEGRATION_DJANGO.md)
- Authentification SimpleJWT (voir DJANGO_AUTH_EXAMPLE.md)
- Paiements (Stripe/PayPal)
- Upload et gestion d'images
- Emails transactionnels
- Analytics et reporting

## 📚 Documentation

Voir `INTEGRATION_DJANGO.md` pour :
- Configuration complète du backend Django
- Liste des endpoints API requis
- Exemples de serializers et views
- Configuration CORS et JWT

## 🚀 Déploiement

### Configuration Replit
Le projet est configuré pour le déploiement Autoscale sur Replit :
- **Build** : `npm run build` - Compile l'application
- **Start** : `npm run start` - Sert l'application buildée sur le port 5000

Pour publier votre application :
1. Cliquez sur "Publish" dans l'interface Replit
2. Sélectionnez "Autoscale Deployment"
3. Les commandes de build et run sont déjà configurées
4. Cliquez sur "Publish" pour déployer

### Variables d'environnement en production
N'oubliez pas de configurer `VITE_API_URL` dans les secrets de production pour pointer vers votre backend Django de production.

## 🎯 Prochaines étapes

1. **Backend Django**
   - Implémenter les modèles (Product, Order, Cart, etc.)
   - Créer les serializers DRF
   - Configurer les endpoints API
   - Mettre en place l'authentification JWT

2. **Frontend**
   - Connecter aux vraies données
   - Implémenter le paiement
   - Ajouter des tests
   - Optimiser les performances

3. **Production**
   - Monitoring
   - CDN pour les assets
   - Cache (Redis côté Django)

## 💡 Conseils de développement

### Mode mock (sans backend)
Pour développer sans Django, vous pouvez créer un mock API :
```typescript
// src/lib/mockApi.ts
export const mockData = {
  products: [...],
  cart: {...},
};
```

### Hot Reload
Vite offre le HMR (Hot Module Replacement) - vos changements apparaissent instantanément sans recharger la page.

### TypeScript
Toutes les données sont typées - votre éditeur vous aidera avec l'autocomplétion et détectera les erreurs avant l'exécution.

## 🤝 Contribution

Pour ajouter une nouvelle fonctionnalité :
1. Créer le service API dans `src/services/api/`
2. Ajouter les types dans `src/types/`
3. Créer les hooks si nécessaire dans `src/hooks/`
4. Implémenter la page/composant
5. Mettre à jour cette documentation

## 📝 Notes importantes

- **Port 5000** : Le frontend doit tourner sur ce port pour Replit
- **CORS** : Configurez Django pour accepter les requêtes depuis `http://localhost:5000`
- **JWT** : Le token est envoyé automatiquement dans le header `Authorization: Bearer <token>`
- **Erreurs 401** : Redirection automatique vers `/login`

## 🔒 Sécurité

- Ne jamais exposer les secrets dans le code
- Utiliser `.env` pour les variables sensibles
- Valider toutes les entrées utilisateur côté frontend ET backend
- Sanitize les données avant affichage (XSS protection)

---

**Développé pour Replit** | **Prêt pour Django backend**
