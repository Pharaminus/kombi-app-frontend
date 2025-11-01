# 🎭 Guide des Dashboards Multi-Rôles KOM-B

## 🚀 Accès rapide aux dashboards

Votre plateforme KOM-B dispose maintenant de **4 rôles** avec des dashboards dédiés :

### 1️⃣ **Customer** (Client) - Rôle par défaut
- **URL** : `/` (page d'accueil)
- **Fonctionnalités** : Navigation, achat, panier, commandes, avis

### 2️⃣ **Vendor** (Vendeur)
- **URL** : `/vendor/dashboard`
- **Fonctionnalités** :
  - Statistiques produits et revenus
  - Gestion produits (stock, prix, statut)
  - Suivi des commandes clients
  - Activité récente

### 3️⃣ **Delivery** (Livreur)
- **URL** : `/delivery/dashboard`
- **Fonctionnalités** :
  - Livraisons assignées
  - Livraisons en cours
  - Historique des livraisons terminées
  - Suivi GPS et temps de livraison

### 4️⃣ **Admin** (Administrateur)
- **URL** : `/admin/dashboard`
- **Fonctionnalités** :
  - Gestion de tous les utilisateurs
  - Validation nouveaux vendeurs
  - Statistiques plateforme complètes
  - Analytiques par catégorie
  - Suivi du chiffre d'affaires

---

## 🔄 Changer le rôle d'un utilisateur

### Méthode 1 : Script Python (Recommandé)

```bash
python change_user_role.py demo@komb.com vendor
```

Remplacez `vendor` par : `customer`, `vendor`, `delivery` ou `admin`

### Méthode 2 : Django Shell

```bash
python manage.py shell
```

Puis dans le shell :

```python
from accounts.models import User

# Récupérer l'utilisateur
user = User.objects.get(email='demo@komb.com')

# Changer le rôle
user.role = 'vendor'  # ou 'delivery', 'admin', 'customer'
user.save()

# Vérifier
print(f"Rôle actuel: {user.role}")
```

---

## 📝 Compte de démonstration

**Email** : `demo@komb.com`  
**Mot de passe** : `demo123`  
**Rôle par défaut** : `customer`

---

## 🎨 Aperçu des dashboards

### Dashboard Vendeur (`/vendor/dashboard`)
```
┌─────────────────────────────────────────────┐
│  Tableau de bord Vendeur                   │
│  La Ferme Du Soleil Levant                 │
├─────────────────────────────────────────────┤
│  📦 Total Products    🛒 Active Orders      │
│     24                  12                  │
│  +3 this month         5 pending           │
│                                             │
│  💰 Revenue: $3,245 (+12%)                 │
├─────────────────────────────────────────────┤
│  [Aperçu] [Mes Produits] [Commandes]       │
│                                             │
│  • Tomates Bio - 2.50€/kg - Stock: 45      │
│  • Carottes - 1.80€/kg - Stock: 12 ⚠️     │
│  • Salades - 1.50€/pcs - Rupture 🔴       │
└─────────────────────────────────────────────┘
```

### Dashboard Livreur (`/delivery/dashboard`)
```
┌─────────────────────────────────────────────┐
│  Tableau de bord Livreur                   │
│  Mes livraisons KOM-B                      │
├─────────────────────────────────────────────┤
│  🚚 Livraisons    ✅ Terminées  ⏱️ Temps   │
│     du jour          145          32 min   │
│     8                Ce mois      moyen     │
├─────────────────────────────────────────────┤
│  [En attente] [En cours] [Terminées]       │
│                                             │
│  DEL-001 - Jean Dupont                     │
│  📍 15 Rue de la Paix, 75001 Paris        │
│  Distance: 2.3 km • ETA: 15 min            │
│  [Commencer]                               │
└─────────────────────────────────────────────┘
```

### Dashboard Administrateur (`/admin/dashboard`)
```
┌─────────────────────────────────────────────┐
│  Tableau de bord Administrateur            │
│  Gestion de la plateforme KOM-B           │
├─────────────────────────────────────────────┤
│  👥 Utilisateurs  🏪 Vendeurs  💰 CA       │
│     1,234          45          45,231€     │
│  +54 ce mois      +3 nouveaux  +18%        │
│                                             │
│  🛍️ Commandes: 892 (+126 cette semaine)   │
├─────────────────────────────────────────────┤
│  [Aperçu] [Utilisateurs] [Vendeurs] [📊]   │
│                                             │
│  • Nouveau vendeur: Fruits de Saison       │
│  • Pic de commandes: +42 aujourd'hui       │
│  • Taux de conversion: 3.2%                │
└─────────────────────────────────────────────┘
```

---

## ✅ Checklist de test

- [ ] Connexion avec `demo@komb.com` / `demo123`
- [ ] Changer le rôle en `vendor`
- [ ] Accéder à `/vendor/dashboard`
- [ ] Tester l'onglet "Mes Produits"
- [ ] Tester l'onglet "Commandes"
- [ ] Changer le rôle en `delivery`
- [ ] Accéder à `/delivery/dashboard`
- [ ] Tester les filtres (En attente, En cours, Terminées)
- [ ] Changer le rôle en `admin`
- [ ] Accéder à `/admin/dashboard`
- [ ] Tester tous les onglets (Users, Vendors, Analytics)

---

## 🔐 Sécurité

⚠️ **Important** : Les dashboards actuels sont des interfaces **frontend uniquement**.

Pour la production, il faudra :
1. Ajouter des **permissions backend** dans Django (DRF permissions)
2. Protéger les routes avec **authentification JWT**
3. Vérifier le rôle utilisateur côté serveur
4. Créer des **endpoints API dédiés** pour chaque rôle

Exemple de protection backend :
```python
from rest_framework.permissions import BasePermission

class IsVendor(BasePermission):
    def has_permission(self, request, view):
        return request.user.role == 'vendor'
```

---

**Dernière mise à jour** : 2025-11-01  
**Version** : 1.0.0 - SQLite + Multi-rôles
