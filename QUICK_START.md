# 🚀 Quick Start - Frontend E-commerce KOM-B

Ce guide vous permet de démarrer rapidement avec le frontend de la plateforme e-commerce KOM-B.

## 📋 Prérequis

- Node.js 18+ installé
- Un éditeur de code (VS Code recommandé)
- Backend Django (optionnel pour le développement initial)

## 🏁 Démarrage Rapide

### 1. Configuration initiale

```bash
# Les dépendances sont déjà installées dans Replit
# Si vous travaillez en local, exécutez :
npm install
```

### 2. Configuration de l'environnement

Créez un fichier `.env` à la racine :

```bash
# URL de votre backend Django
VITE_API_URL=http://localhost:8000/api

# Optionnel : Clé Stripe pour les paiements
# VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur **http://localhost:5000**

## 📂 Structure du Projet

```
src/
├── components/        # Composants React réutilisables
│   ├── ecommerce/    # Composants spécifiques e-commerce
│   ├── layout/       # Header, Footer, Navigation
│   └── ui/           # shadcn/ui components
├── pages/            # Pages de l'application
├── hooks/            # Custom hooks (useAuth, useCart, etc.)
├── services/         # Services API pour Django
├── types/            # Types TypeScript
└── lib/              # Utilitaires et configuration
```

## 🔑 Fonctionnalités Principales

### Authentification
```typescript
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  const handleLogin = async () => {
    await login('email@example.com', 'password');
  };
}
```

### Panier
```typescript
import { useCart } from '@/hooks/useCart';

function ProductPage() {
  const { addItem, cart } = useCart();
  
  const handleAddToCart = async () => {
    await addItem(productId, quantity);
  };
}
```

### Appels API
```typescript
import { productsApi } from '@/services/api';

// Récupérer des produits
const products = await productsApi.getAll();

// Rechercher
const results = await productsApi.search('keyword');
```

## 🎨 Composants UI Disponibles

### SearchBar
```tsx
import { SearchBar } from '@/components/ecommerce';

<SearchBar />
```

### ProductFilters
```tsx
import { ProductFilters } from '@/components/ecommerce';

<ProductFilters 
  onFilterChange={handleFilters}
  categories={categories}
/>
```

### QuickView
```tsx
import { QuickView } from '@/components/ecommerce';

<QuickView 
  product={selectedProduct}
  open={isOpen}
  onOpenChange={setIsOpen}
/>
```

### EmptyState
```tsx
import { EmptyState } from '@/components/ecommerce';

<EmptyState type="cart" />
```

### SkeletonLoader
```tsx
import { ProductCardSkeleton } from '@/components/ecommerce';

{isLoading ? <ProductCardSkeleton /> : <ProductCard />}
```

## 🔧 Développement

### Mode Mock (Sans Backend)

Si vous n'avez pas encore de backend Django, créez un fichier `src/lib/mockApi.ts` :

```typescript
export const mockProducts = [
  {
    id: '1',
    name: 'Produit Test',
    price: 29.99,
    stock: 10,
    // ... autres champs
  }
];

// Utilisez ces données dans vos composants
```

### Hot Reload

Vite offre le HMR (Hot Module Replacement) - vos changements apparaissent instantanément.

### TypeScript

Tout le projet est typé. Profitez de l'autocomplétion et de la détection d'erreurs.

## 📚 Documentation Complète

- **[replit.md](./replit.md)** - Documentation complète du projet
- **[INTEGRATION_DJANGO.md](./INTEGRATION_DJANGO.md)** - Guide d'intégration Django
- **[DJANGO_AUTH_EXAMPLE.md](./DJANGO_AUTH_EXAMPLE.md)** - Exemples de code Django

## 🐛 Résolution de Problèmes

### Le site ne charge pas
1. Vérifiez que le serveur Vite est démarré (`npm run dev`)
2. Vérifiez que le port 5000 est disponible
3. Consultez les logs du workflow "Start application"

### Erreur 401 (Non autorisé)
1. Vérifiez que votre backend Django est démarré
2. Vérifiez l'URL dans `.env` (VITE_API_URL)
3. Assurez-vous que CORS est configuré côté Django

### Erreur de connexion au backend
1. Le backend Django est-il démarré ?
2. L'URL dans `.env` est-elle correcte ?
3. CORS est-il configuré pour accepter `http://localhost:5000` ?

## 🚀 Déploiement sur Replit

Le projet est prêt pour le déploiement Autoscale :

```bash
# Scripts disponibles
npm run dev      # Développement local
npm run build    # Build de production
npm run start    # Servir la version buildée
```

Pour publier sur Replit :
1. Cliquez sur "Publish" dans l'interface
2. Sélectionnez "Autoscale Deployment"
3. Configuration automatique (déjà configurée)
4. Déployez !

**Important** : Configurez `VITE_API_URL` dans les secrets de production.

## 🤝 Prochaines Étapes

1. **Backend Django** : Implémentez les endpoints API (voir INTEGRATION_DJANGO.md)
2. **Tests** : Ajoutez des tests unitaires et d'intégration
3. **Performance** : Optimisez avec React.memo, useMemo, useCallback
4. **Production** : Monitoring et analytics

## 💡 Astuces

- Utilisez `data-testid` pour faciliter les tests
- Suivez les conventions de nommage du projet
- Consultez les maquettes dans le dossier `Maquette/`
- Gardez les composants petits et réutilisables

---

**Besoin d'aide ?** Consultez la documentation complète dans [replit.md](./replit.md)
