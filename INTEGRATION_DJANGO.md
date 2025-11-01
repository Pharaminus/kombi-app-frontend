# Intégration avec Django Backend

Ce projet frontend React est configuré pour communiquer avec un backend Django via API REST.

## Configuration du Frontend

### 1. Variables d'environnement

Créez un fichier `.env` à la racine du projet :

```bash
VITE_API_URL=http://localhost:8000/api
```

### 2. Structure des Services API

Tous les appels API sont centralisés dans `src/services/api/` :

- `auth.ts` - Authentification et gestion des utilisateurs
- `products.ts` - Gestion des produits
- `cart.ts` - Panier d'achat
- `orders.ts` - Commandes
- `wishlist.ts` - Liste de souhaits
- `reviews.ts` - Avis et évaluations
- `notifications.ts` - Notifications

### 3. Client API

Le client API (`src/lib/api.ts`) gère automatiquement :

- Authentification par token JWT dans les headers
- Interception des erreurs 401 (redirection vers login)
- Timeout de 30 secondes
- Headers JSON appropriés

## Configuration du Backend Django

### 1. Dépendances recommandées

```bash
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers
```

### 2. Settings Django

```python
# settings.py

INSTALLED_APPS = [
    ...
    'rest_framework',
    'rest_framework_simplejwt',
    'corsheaders',
    'your_ecommerce_app',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    ...
]

# CORS Configuration
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5000",  # Replit frontend
    "http://localhost:3000",  # Alternative dev port
]

CORS_ALLOW_CREDENTIALS = True

# REST Framework Configuration
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
}

# JWT Configuration
from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': False,
    'BLACKLIST_AFTER_ROTATION': True,
    'UPDATE_LAST_LOGIN': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
    'AUTH_HEADER_NAME': 'HTTP_AUTHORIZATION',
    'USER_ID_FIELD': 'id',
    'USER_ID_CLAIM': 'user_id',
}

# Pour le blacklisting des tokens
INSTALLED_APPS += ['rest_framework_simplejwt.token_blacklist']
```

### 3. URLs Django

```python
# urls.py

from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    # SimpleJWT endpoints (utilisés par le frontend)
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # Endpoints custom pour votre app
    path('api/auth/', include('your_ecommerce_app.auth_urls')),
    path('api/', include('your_ecommerce_app.urls')),
]
```

### 4. Exemple de ViewSet Django

```python
# views.py

from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'price']
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'created_at', 'rating']
    
    @action(detail=True, methods=['get'])
    def recommended(self, request, pk=None):
        product = self.get_object()
        recommended = Product.objects.filter(
            category=product.category
        ).exclude(id=product.id)[:10]
        serializer = self.get_serializer(recommended, many=True)
        return Response(serializer.data)
```

### 5. Exemple de Serializer

```python
# serializers.py

from rest_framework import serializers

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    seller = SellerSerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    
    class Meta:
        model = Product
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'rating', 'review_count']
```

## Endpoints API Attendus

Le frontend s'attend aux endpoints suivants :

### Authentification
- `POST /api/token/` - Connexion avec SimpleJWT (retourne { access, refresh })
- `POST /api/token/refresh/` - Rafraîchir le token d'accès (retourne { access })
- `POST /api/auth/register/` - Inscription (retourne { access, refresh, user })
- `POST /api/auth/logout/` - Déconnexion (blacklist le refresh token)
- `POST /api/auth/verify-email/` - Vérification email
- `POST /api/auth/password-reset/` - Demande de reset
- `POST /api/auth/password-reset/confirm/` - Confirmer le reset
- `GET /api/auth/me/` - Profil utilisateur courant
- `PATCH /api/auth/me/` - Mise à jour profil

### Produits
- `GET /api/products/` - Liste des produits (avec filtres, recherche, pagination)
- `GET /api/products/{id}/` - Détail produit
- `GET /api/products/slug/{slug}/` - Produit par slug
- `GET /api/products/{id}/recommended/` - Produits recommandés
- `GET /api/products/{id}/reviews/` - Avis produit

### Panier
- `GET /api/cart/` - Récupérer le panier
- `POST /api/cart/items/` - Ajouter au panier
- `PATCH /api/cart/items/{id}/` - Modifier quantité
- `DELETE /api/cart/items/{id}/` - Retirer du panier
- `DELETE /api/cart/clear/` - Vider le panier

### Commandes
- `GET /api/orders/` - Liste des commandes
- `GET /api/orders/{id}/` - Détail commande
- `POST /api/orders/` - Créer une commande
- `POST /api/orders/{id}/cancel/` - Annuler une commande
- `POST /api/orders/{id}/return/` - Demander un retour
- `GET /api/orders/{id}/tracking/` - Suivre une commande

### Wishlist
- `GET /api/wishlist/` - Récupérer la wishlist
- `POST /api/wishlist/products/` - Ajouter à la wishlist
- `DELETE /api/wishlist/products/{id}/` - Retirer de la wishlist

### Avis
- `POST /api/products/{id}/reviews/` - Créer un avis
- `POST /api/reviews/{id}/helpful/` - Marquer comme utile

### Notifications
- `GET /api/notifications/` - Liste des notifications
- `PATCH /api/notifications/{id}/` - Marquer comme lu
- `POST /api/notifications/mark-all-read/` - Tout marquer comme lu
- `GET /api/notifications/unread-count/` - Nombre de non lus

## Format des Réponses

### Listes paginées
```json
{
  "count": 100,
  "results": [...]
}
```

### Erreurs
```json
{
  "detail": "Message d'erreur",
  "field_name": ["Erreur spécifique au champ"]
}
```

## Authentification

### Flux JWT avec Refresh Tokens

Le frontend utilise le système de tokens JWT de Django REST Framework SimpleJWT :

1. **Connexion** : L'utilisateur se connecte via `POST /api/token/` et reçoit :
   ```json
   {
     "access": "<access_token>",  // Expire après 1 jour (configurable)
     "refresh": "<refresh_token>"  // Expire après 7 jours (configurable)
   }
   ```

2. **Requêtes authentifiées** : Le frontend envoie le token d'accès dans le header :
   ```
   Authorization: Bearer <access_token>
   ```

3. **Refresh automatique** : Quand le token d'accès expire (401), le frontend :
   - Envoie le refresh token à `POST /api/token/refresh/`
   - Reçoit un nouveau token d'accès
   - Rejoue la requête originale avec le nouveau token
   - Tout ceci se fait automatiquement via l'intercepteur Axios

4. **Déconnexion** : Le frontend envoie le refresh token à `POST /api/auth/logout/` pour le blacklister

### Backend Django

Le backend doit :
1. Valider le token d'accès
2. Retourner 401 si invalide/expiré (le frontend s'occupera du refresh)
3. Associer la requête à l'utilisateur authentifié
4. Implémenter un endpoint custom de logout pour blacklister les refresh tokens

## Tests avec Mock Data

Pour tester le frontend sans backend, vous pouvez créer un fichier `src/lib/mockApi.ts` qui retourne des données fictives.

## Déploiement

### Frontend (Replit)
```bash
npm run build
```

### Backend (Django)
```bash
python manage.py collectstatic
gunicorn project.wsgi:application
```

N'oubliez pas de configurer CORS et les variables d'environnement en production !
