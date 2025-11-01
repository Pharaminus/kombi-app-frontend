# Exemple d'implémentation de l'authentification Django

Ce fichier fournit des exemples de code pour implémenter les endpoints d'authentification requis par le frontend.

## Installation

```bash
pip install djangorestframework djangorestframework-simplejwt django-cors-headers
```

## Views.py (Endpoints custom)

```python
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from .serializers import UserSerializer, RegisterSerializer

User = get_user_model()

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    """
    Endpoint d'inscription - POST /api/auth/register/
    Retourne { access, refresh, user }
    """
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        
        # Générer les tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    """
    Endpoint de déconnexion - POST /api/auth/logout/
    Blacklist le refresh token
    """
    try:
        refresh_token = request.data.get('refresh')
        if refresh_token:
            token = RefreshToken(refresh_token)
            token.blacklist()
        return Response({'message': 'Déconnexion réussie'}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def get_current_user(request):
    """
    Endpoint profil utilisateur - GET/PATCH /api/auth/me/
    """
    if request.method == 'GET':
        serializer = UserSerializer(request.user)
        return Response(serializer.data)
    
    elif request.method == 'PATCH':
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
```

## Serializers.py

```python
from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name', 'phone', 'avatar', 'created_at']
        read_only_fields = ['id', 'created_at']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    
    class Meta:
        model = User
        fields = ['email', 'password', 'first_name', 'last_name', 'phone']
    
    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            phone=validated_data.get('phone', None)
        )
        return user
```

## URLs.py (Auth URLs)

```python
# your_ecommerce_app/auth_urls.py

from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('logout/', views.logout, name='logout'),
    # GET et PATCH sur le même endpoint 'me/' grâce à @api_view(['GET', 'PATCH'])
    # Ou utiliser des endpoints séparés :
    path('me/', views.get_current_user, name='current_user'),  # GET uniquement
    # path('me/update/', views.update_profile, name='update_profile'),  # Alternative PATCH
]

# Note: Si vous voulez un seul endpoint pour GET et PATCH, utilisez:
# @api_view(['GET', 'PATCH'])
# def user_profile(request):
#     if request.method == 'GET':
#         return get_current_user(request)
#     elif request.method == 'PATCH':
#         return update_profile(request)
```

## Models.py (Exemple de modèle User custom)

```python
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    username = None  # Désactiver le username
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []
    
    def __str__(self):
        return self.email
```

## Settings.py

```python
# Custom User Model
AUTH_USER_MODEL = 'your_app.User'

# REST Framework
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
}

# SimpleJWT
from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': False,
    'BLACKLIST_AFTER_ROTATION': True,
    'UPDATE_LAST_LOGIN': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
}

# Activer le blacklisting des tokens
# Si INSTALLED_APPS est un tuple, convertir en liste d'abord
INSTALLED_APPS = list(INSTALLED_APPS) if isinstance(INSTALLED_APPS, tuple) else INSTALLED_APPS
INSTALLED_APPS.append('rest_framework_simplejwt.token_blacklist')

# Ou directement si c'est une liste :
# INSTALLED_APPS = [
#     ...
#     'rest_framework_simplejwt.token_blacklist',
# ]
```

## Migrations

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py migrate token_blacklist  # Pour le blacklisting
```

## Test avec curl

```bash
# Inscription
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePass123!",
    "first_name": "John",
    "last_name": "Doe"
  }'

# Connexion
curl -X POST http://localhost:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePass123!"
  }'

# Profil utilisateur (avec token)
curl -X GET http://localhost:8000/api/auth/me/ \
  -H "Authorization: Bearer <access_token>"

# Refresh token
curl -X POST http://localhost:8000/api/token/refresh/ \
  -H "Content-Type: application/json" \
  -d '{
    "refresh": "<refresh_token>"
  }'

# Déconnexion
curl -X POST http://localhost:8000/api/auth/logout/ \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "refresh": "<refresh_token>"
  }'
```

## Notes importantes

1. **Blacklisting** : Pensez à exécuter une tâche périodique pour nettoyer les tokens expirés :
   ```python
   # Dans un management command ou celery task
   from rest_framework_simplejwt.token_blacklist.models import OutstandingToken
   OutstandingToken.objects.filter(expires_at__lt=timezone.now()).delete()
   ```

2. **Email unique** : Assurez-vous que l'email est unique dans votre base de données

3. **CORS** : N'oubliez pas de configurer CORS pour accepter les requêtes depuis `http://localhost:5000`

4. **Production** : En production, utilisez HTTPS et configurez des tokens avec une durée de vie appropriée
