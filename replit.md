# KOM-B E-commerce - Full Stack Django + React

## 🎯 Vue d'ensemble

Plateforme e-commerce moderne **KOM-B** ("De la plantation à votre table") construite avec **Django REST Framework** (backend) et **React + TypeScript** (frontend). Architecture full-stack optimisée pour gérer de gros volumes d'utilisateurs.

## 🏗️ Architecture

### Backend Stack
- **Django 5.2** + **Django REST Framework** pour l'API REST
- **SQLite** (base de données locale, remplace PostgreSQL)
- **SimpleJWT** pour l'authentification JWT
- **django-cors-headers** pour CORS
- **Whitenoise** pour servir les static files React
- **5 apps Django** : accounts, catalog, cart, orders, engagement
- **Système multi-rôles** : Customer, Vendor, Delivery, Admin

### Frontend Stack
- **React 18** + **TypeScript** pour l'interface utilisateur
- **Vite** pour le build ultra-rapide
- **Tailwind CSS** + **shadcn/ui** pour le design
- **React Router** pour la navigation
- **TanStack Query** pour la gestion des données
- **Zustand** pour l'état global
- **Axios** pour les appels API

### Structure du projet
```
Backend (Django):
komb_backend/          # Configuration Django
├── settings.py        # PostgreSQL, JWT, CORS, static files
└── urls.py            # Routes principales

accounts/              # Utilisateurs et authentification
├── models.py          # User, Address, PaymentMethod
├── views.py           # Register, Profile
├── serializers.py     # UserSerializer, RegisterSerializer
└── urls.py            # /api/auth/*

catalog/               # Catalogue produits
├── models.py          # Category, Seller, Product
├── views.py           # ProductViewSet (filtres, search)
├── serializers.py     # ProductSerializer
└── management/commands/seed_data.py  # Seed database

cart/                  # Panier d'achat
├── models.py          # Cart, CartItem
├── views.py           # CRUD panier
└── urls.py            # /api/cart/*

orders/                # Commandes
├── models.py          # Order, OrderItem
├── views.py           # Create, List, Cancel
└── urls.py            # /api/orders/*

engagement/            # Reviews, Wishlist, Notifications
├── models.py          # Review, Wishlist, Notification
├── views.py           # API endpoints
└── urls.py            # /api/reviews/*, /api/wishlist/*, /api/notifications/*

Frontend (React):
src/
├── components/        # Composants UI réutilisables
├── pages/             # Pages de l'application
├── services/          # Services API pour Django
└── lib/               # Utilitaires et config

dist/                  # Frontend buildé (servi par Django)
```

## 🔧 Configuration

### Variables d'environnement
Les secrets sont automatiquement configurés par Replit :
- `DATABASE_URL` - Non utilisé (SQLite local utilisé à la place)
- `DJANGO_SECRET_KEY` - (optionnel, auto-généré si absent)

### Développement
```bash
# Backend Django
python manage.py runserver 0.0.0.0:5000

# Frontend (dev uniquement, déjà buildé en production)
npm run dev
```

Le serveur Django démarre sur **http://localhost:5000**

## 🔗 API Django REST Framework

### Endpoints disponibles

**Authentification** (`/api/auth/`)
- `POST /api/auth/login/` - Connexion JWT (retourne access + refresh tokens)
- `POST /api/auth/refresh/` - Rafraîchir le token
- `POST /api/auth/register/` - Inscription
- `GET /api/auth/profile/` - Profil utilisateur (authentifié)
- `PUT /api/auth/profile/` - Mise à jour profil (authentifié)

**Produits** (`/api/products/`)
- `GET /api/products/` - Liste produits (avec filtres : category, minPrice, maxPrice, minRating, inStock, search)
- `GET /api/products/{slug}/` - Détail produit par slug
- `GET /api/products/search/?q=<query>` - Recherche produits
- `GET /api/products/recommended/` - Produits recommandés

**Catégories** (`/api/categories/`)
- `GET /api/categories/` - Liste catégories
- `GET /api/categories/{slug}/` - Détail catégorie

**Panier** (`/api/cart/`) - Authentification requise
- `GET /api/cart/` - Voir le panier
- `POST /api/cart/items/` - Ajouter au panier
- `PUT /api/cart/items/{id}/` - Modifier quantité
- `DELETE /api/cart/items/{id}/remove/` - Retirer du panier
- `DELETE /api/cart/clear/` - Vider le panier

**Commandes** (`/api/orders/`) - Authentification requise
- `GET /api/orders/` - Historique commandes
- `GET /api/orders/{id}/` - Détail commande
- `POST /api/orders/create/` - Créer une commande
- `PUT /api/orders/{id}/cancel/` - Annuler commande

**Reviews** (`/api/reviews/`)
- `GET /api/reviews/product/{product_id}/` - Reviews d'un produit
- `POST /api/reviews/create/` - Créer un review (authentifié)
- `PUT /api/reviews/{id}/helpful/` - Marquer comme utile

**Wishlist** (`/api/wishlist/`) - Authentification requise
- `GET /api/wishlist/` - Voir la wishlist
- `POST /api/wishlist/add/` - Ajouter à la wishlist
- `DELETE /api/wishlist/remove/{product_id}/` - Retirer de la wishlist
- `DELETE /api/wishlist/clear/` - Vider la wishlist

**Notifications** (`/api/notifications/`) - Authentification requise
- `GET /api/notifications/` - Liste notifications
- `PUT /api/notifications/{id}/read/` - Marquer comme lu
- `PUT /api/notifications/read-all/` - Tout marquer comme lu
- `DELETE /api/notifications/{id}/` - Supprimer notification
- `GET /api/notifications/unread-count/` - Nombre non lus

### Authentification JWT

```typescript
// 1. Login
POST /api/auth/login/
{
  "email": "demo@komb.com",
  "password": "demo123"
}

// Réponse :
{
  "access": "eyJhbGc...",  // Token valide 1h
  "refresh": "eyJhbGc..."  // Token valide 7j
}

// 2. Utiliser le token
Authorization: Bearer <access_token>

// 3. Rafraîchir le token
POST /api/auth/refresh/
{
  "refresh": "<refresh_token>"
}
```

## 📊 Base de données

### Modèles Django (14 tables SQLite)

**accounts**
- User (custom AbstractBaseUser avec UUID + **rôles** : customer, vendor, delivery, admin)
- Address
- PaymentMethod

**catalog**
- Category
- Seller
- Product (avec JSONField pour images et specifications)

**cart**
- Cart (OneToOne avec User)
- CartItem

**orders**
- Order (avec statuts : pending, confirmed, processing, shipped, delivered, cancelled, refunded)
- OrderItem

**engagement**
- Review
- Wishlist (OneToOne avec User)
- WishlistItem
- Notification

### Seed Database

```bash
python manage.py seed_data
```

Crée :
- 4 catégories (Fruits & Légumes, Viandes & Poissons, Produits Laitiers, Épicerie)
- 1 vendeur (La Ferme Du Soleil Levant)
- 14 produits KOM-B réalistes
- 1 utilisateur demo : `demo@komb.com` / `demo123` (rôle: customer)

## 🎨 Frontend React

### Pages implémentées

**Pages Client** :
- `/` - Page d'accueil avec carousel
- `/login` - Connexion
- `/register` - Inscription
- `/products` - Catalogue produits
- `/products/:slug` - Détail produit
- `/cart` - Panier
- `/wishlist` - Liste de souhaits
- `/orders` - Historique commandes
- `/profile` - Profil utilisateur

**Dashboards Multi-Rôles** :
- `/vendor/dashboard` - Dashboard vendeur (gestion produits, commandes, statistiques)
- `/delivery/dashboard` - Dashboard livreur (livraisons assignées, en cours, terminées)
- `/admin/dashboard` - Dashboard administrateur (utilisateurs, vendeurs, analytiques)

### Intégration API

Les services API dans `src/services/api/` sont prêts à communiquer avec Django :

```typescript
// Exemple : src/services/api/products.ts
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getProducts = async (filters) => {
  const { data } = await axios.get(`${API_URL}/products/`, { params: filters });
  return data;
};
```

## 🚀 Déploiement

### Configuration Replit Autoscale
Le projet est configuré pour le déploiement sur Replit :

**Workflow** : `python manage.py runserver 0.0.0.0:5000`

Django sert :
1. L'API REST sous `/api/*`
2. Les static files React (buildés) sous `/`

### Build frontend
```bash
npm run build  # Compile React dans dist/
```

Django utilise Whitenoise pour servir `dist/` en production.

### Variables d'environnement en production
Configurez dans les secrets Replit :
- `DATABASE_URL` (déjà configuré automatiquement)
- `DJANGO_SECRET_KEY` (optionnel)
- CORS est configuré pour accepter toutes les origines en dev

## 🔒 Sécurité

✅ **Implémenté** :
- Mots de passe hashés avec Django (PBKDF2)
- JWT avec tokens access (1h) et refresh (7j)
- CSRF protection Django
- Validation de propriété des ressources (payment_method, shipping_address)
- Gestion d'erreurs robuste (404 au lieu de 500)

⚠️ **À configurer en production** :
- `DEBUG = False`
- `ALLOWED_HOSTS` spécifique
- `CORS_ALLOW_ALL_ORIGINS = False` avec liste whitelist
- HTTPS obligatoire
- Secret key sécurisé

## 📝 Commandes utiles

```bash
# Django
python manage.py makemigrations   # Créer migrations
python manage.py migrate           # Appliquer migrations
python manage.py seed_data         # Remplir la base
python manage.py createsuperuser   # Admin Django
python manage.py runserver 0.0.0.0:5000

# Frontend
npm run dev       # Dev server Vite
npm run build     # Build production
npm run preview   # Preview build

# Database
python manage.py dbshell  # Console PostgreSQL
```

## 🎯 Prochaines étapes

### Intégration Frontend-Backend
1. Mettre à jour `VITE_API_URL` dans `.env`
2. Adapter les services API dans `src/services/api/` pour utiliser les nouveaux endpoints Django
3. Gérer les tokens JWT dans le frontend (localStorage + intercepteurs Axios)

### Fonctionnalités à ajouter
- Paiements (Stripe/PayPal)
- Upload d'images produits
- Emails transactionnels (confirmation commande, shipping)
- Analytics et reporting
- Admin dashboard

## 👤 Compte de démonstration

**Email** : `demo@komb.com`  
**Password** : `demo123`

## 🤝 Contribution

Structure claire pour ajouter des fonctionnalités :
1. Créer/modifier modèles Django dans l'app appropriée
2. Créer migrations : `python manage.py makemigrations`
3. Appliquer migrations : `python manage.py migrate`
4. Créer serializers DRF
5. Implémenter views/viewsets
6. Ajouter URLs
7. Mettre à jour frontend

## 💡 Notes importantes

- **Port 5000** : Django tourne sur ce port (requis par Replit)
- **CORS** : Configuré pour dev, à restreindre en production
- **JWT** : Access tokens courts (1h), refresh tokens longs (7j)
- **Static Files** : Whitenoise sert le frontend React buildé
- **Database** : SQLite local (`db.sqlite3`)
- **Multi-rôles** : 4 types d'utilisateurs avec dashboards dédiés

## 🎭 Système Multi-Rôles

### Rôles disponibles
1. **Customer** (Client) - Achats, commandes, avis
2. **Vendor** (Vendeur) - Gestion produits, commandes vendeurs
3. **Delivery** (Livreur) - Suivi livraisons
4. **Admin** (Administrateur) - Gestion plateforme complète

### Dashboards par rôle

**Vendor Dashboard** (`/vendor/dashboard`) :
- Statistiques : produits, commandes actives, revenus
- Gestion des produits (stock, prix, statut)
- Suivi des commandes clients
- Activité récente

**Delivery Dashboard** (`/delivery/dashboard`) :
- Livraisons assignées, en cours, terminées
- Suivi GPS et distances
- Temps de livraison moyen
- Historique des livraisons

**Admin Dashboard** (`/admin/dashboard`) :
- Gestion utilisateurs (tous rôles)
- Validation nouveaux vendeurs
- Statistiques plateforme globales
- Analytiques par catégorie
- Suivi chiffre d'affaires

### Accès aux dashboards
Pour accéder aux dashboards, modifiez le rôle de l'utilisateur dans la base SQLite :
```python
# Dans Django shell
python manage.py shell
>>> from accounts.models import User
>>> user = User.objects.get(email='demo@komb.com')
>>> user.role = 'vendor'  # ou 'delivery', 'admin'
>>> user.save()
```

---

**Stack** : Django 5.2 + DRF + SQLite + React 18 + TypeScript + Vite  
**Multi-rôles** : Customer, Vendor, Delivery, Admin  
**Prêt pour production** ✅
