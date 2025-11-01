# 🛒 Workflow de Commande KOM-B

## Vue d'ensemble du parcours d'achat

Ce document décrit le workflow complet de commande d'un produit dans l'application KOM-B, de la découverte du produit jusqu'à la confirmation de la commande.

---

## 📋 Étapes du Workflow

### 1️⃣ **Découverte des produits**

**Pages concernées:** `/` (Home), `/products` (Liste des produits)

**Actions utilisateur:**
- Parcourir les catégories de produits
- Utiliser la barre de recherche
- Filtrer par prix, distance, fraîcheur, qualité
- Voir les offres du jour et produits recommandés

**Navigation:**
- Cliquer sur une carte produit → Redirige vers `/products/:productId`

---

### 2️⃣ **Détail du produit**

**Page:** `/products/:productId`

**Informations affichées:**
- Galerie d'images du produit
- Prix et réduction éventuelle
- Description détaillée
- Spécifications (poids, origine, catégorie)
- Informations vendeur (nom, note, localisation)
- Avis clients avec notes et commentaires
- Produits similaires
- Stock disponible

**Actions utilisateur:**

#### A. Ajouter au panier
1. Sélectionner la quantité (boutons +/-)
2. Cliquer sur **"Ajouter au panier"**
3. Toast de confirmation affiché
4. Produit ajouté au panier (stockage session/local)
5. L'utilisateur peut continuer ses achats

#### B. Acheter maintenant
1. Sélectionner la quantité
2. Cliquer sur **"Acheter maintenant"**
3. Ajout automatique au panier
4. Redirection automatique vers `/cart`

#### C. Ajouter aux favoris
- Cliquer sur l'icône cœur ❤️
- Toast de confirmation
- Produit ajouté à la wishlist (`/wishlist`)

**Navigation:**
- "Ajouter au panier" → Reste sur la page (toast)
- "Acheter maintenant" → Redirige vers `/cart`
- Lien "Voir la boutique" → Redirige vers `/seller/:sellerName`

---

### 3️⃣ **Panier**

**Page:** `/cart`

**Informations affichées:**
- Liste des articles avec images, noms, prix, quantités
- Nom du vendeur pour chaque article
- État du stock (En stock / Rupture de stock)
- Sous-total par article
- Résumé : Sous-total, Frais de livraison, Total

**Actions utilisateur:**
- ✅ Sélectionner/Désélectionner des articles (cases à cocher)
- ➕➖ Modifier les quantités (boutons +/-)
- 🗑️ Supprimer un article (toast de confirmation)
- 📋 "Tout sélectionner" pour sélectionner tous les articles
- 🛍️ "Continuer mes achats" → Retour à `/products`
- 💳 **"Procéder au paiement"** → Redirige vers `/payment`

**Validation:**
- Le bouton "Procéder au paiement" est désactivé si aucun article n'est sélectionné
- Toast d'erreur si tentative de paiement sans sélection

**Données transmises au paiement:**
```javascript
// Sauvegarde dans sessionStorage
sessionStorage.setItem('cartItems', JSON.stringify(selectedItems));
sessionStorage.setItem('cartSummary', JSON.stringify({ subtotal, shipping, total }));
```

**État panier vide:**
- Message "Votre panier est vide"
- Bouton "Commencer mes achats" → `/products`

---

### 4️⃣ **Paiement**

**Page:** `/payment`

**Sections:**

#### A. Adresse de livraison
- Affichage de l'adresse par défaut
- Nom complet, téléphone, adresse
- Bouton "Modifier l'adresse" (à implémenter avec modal)

#### B. Méthode de paiement
Trois options disponibles:

1. **Mobile Money** (Badge "Populaire")
   - Orange Money, MTN MoMo
   - Champ: Numéro Mobile Money
   - Logos Orange & MTN affichés

2. **Carte bancaire**
   - Visa, Mastercard
   - Champs: Numéro carte, Nom, Date d'expiration, CVV
   - Logos Visa & Mastercard affichés

3. **Paiement à la livraison**
   - Cash à la réception
   - Message informatif affiché

#### C. Résumé de la commande (Sidebar)
- Liste des articles avec images miniatures
- Quantités et prix par article
- Sous-total
- Frais de livraison
- **Total en grand** (orange)
- Message de sécurité

**Actions utilisateur:**
1. Sélectionner une méthode de paiement
2. Remplir les informations requises
3. Cliquer sur **"Confirmer le paiement"**

**Validation:**
- Mobile Money: Vérification du numéro
- Carte: Vérification de tous les champs
- Toast d'erreur si champs manquants

**Processus de confirmation:**
1. Bouton devient "Traitement en cours..." (spinner)
2. Simulation de paiement (2 secondes)
3. Nettoyage du sessionStorage (panier vidé)
4. Toast de succès avec message de confirmation
5. Redirection automatique vers `/orders` (1.5 secondes)

---

### 5️⃣ **Confirmation et suivi**

**Page:** `/orders`

**Après paiement:**
- La nouvelle commande apparaît dans la liste
- Statut initial: "En préparation"
- Badge avec le statut
- Informations complètes de la commande

**Actions disponibles:**
- 🚚 "Suivre la livraison" → `/orders/:orderId/tracking`
- 📋 "Voir les détails" → `/orders/:orderId`
- ⭐ "Laisser un avis" → `/orders/:orderId/review` (si livré)
- 🔄 "Retour & Remboursement" → `/returns` (si livré)

---

## 🎯 Points clés du workflow

### Feedback utilisateur
✅ **Toasts de notification** à chaque action importante:
- Ajout au panier
- Ajout/Retrait des favoris
- Suppression d'article du panier
- Erreurs de validation
- Confirmation de paiement

### Persistance des données
- **sessionStorage** pour le panier (entre pages)
- Nettoyage après confirmation de paiement
- À améliorer: utiliser Context API ou Redux pour un vrai state management

### États de chargement
- Spinners pendant les opérations
- Boutons désactivés pendant le traitement
- Messages d'attente clairs

### Navigation fluide
- Boutons "Retour" sur toutes les pages
- Liens contextuels (vendeur, produits similaires)
- Breadcrumb implicite via navigation

---

## 🔄 Schéma du flux

```
┌─────────────────┐
│   HOME/PRODUCTS │
└────────┬────────┘
         │ (clic sur produit)
         ▼
┌─────────────────┐
│ PRODUCT DETAIL  │
│                 │
│ [Ajouter panier]│──┐
│ [Acheter maint.]│  │
│ [❤️ Favoris]    │  │
└────────┬────────┘  │
         │           │
         │ (acheter  │ (ajouter)
         │  maintenant)│
         │           │
         ▼           ▼
    ┌────────────────┐
    │     CART       │
    │                │
    │ [Sélection]    │
    │ [Quantités]    │
    │ [Supprimer]    │
    │                │
    │ [Procéder →]   │
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │    PAYMENT     │
    │                │
    │ [Adresse]      │
    │ [Méthode]      │
    │ [Confirmer]    │
    └────────┬───────┘
             │
             ▼
    ┌────────────────┐
    │    ORDERS      │
    │                │
    │ [Détails]      │
    │ [Suivi]        │
    │ [Avis]         │
    └────────────────┘
```

---

## 🚀 Améliorations futures suggérées

1. **State Management**: Implémenter Context API ou Zustand
2. **API Backend**: Remplacer les données mock par de vrais appels API
3. **Authentification**: Vérifier l'utilisateur avant paiement
4. **Stock en temps réel**: Vérification côté serveur
5. **Notifications email**: Confirmation de commande par email
6. **Multi-vendeurs**: Gestion de paniers avec plusieurs vendeurs
7. **Historique**: Sauvegarder le panier pour utilisateurs connectés
8. **Codes promo**: Système de réduction/coupon
9. **Adresses multiples**: Gestion de plusieurs adresses de livraison
10. **Mode invité**: Permettre l'achat sans compte

---

## 📱 Responsive Design

Le workflow est entièrement responsive:
- **Mobile**: Navigation simplifiée, boutons tactiles
- **Tablet**: Grilles adaptatives
- **Desktop**: Vue complète avec sidebars

---

**Date de création:** 25 octobre 2025  
**Version:** 1.0  
**Auteur:** Équipe KOM-B
