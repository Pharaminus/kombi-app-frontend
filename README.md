# KOM-B Frontend

Bienvenue sur **KOM-B**, la plateforme moderne pour acheter et vendre des produits agricoles et transformés, du producteur au consommateur.

---

## 🚀 Démarrage rapide

```sh
git clone <YOUR_GIT_URL>
cd kom-b-frontend-maquette
npm install
npm run dev
```

---

## 🛠️ Technologies utilisées

- Vite
- React
- TypeScript
- shadcn/ui
- Tailwind CSS
- Lucide Icons

---

## 📁 Structure du projet

- `src/` – Code source principal (pages, composants, hooks, etc.)
- `public/` – Fichiers statiques
- `Maquette/` – Maquettes et ressources graphiques
- Fichiers de configuration : `tailwind.config.ts`, `vite.config.ts`, etc.

---

## ✨ Fonctionnalités principales

### Authentification et Compte
- ✅ Connexion (email, Google, Facebook)
- ✅ Inscription avec vérification
- ✅ Profil utilisateur complet
- ✅ Gestion des paramètres

### Navigation et Découverte
- ✅ Page d'accueil avec catégories et recommandations
- ✅ Catalogue de produits avec filtres avancés
- ✅ Recherche et pagination
- ✅ Vue détaillée des produits avec avis
- ✅ Profil des vendeurs/producteurs
- ✅ Historique des produits consultés

### Shopping et Commandes
- ✅ Panier d'achat interactif
- ✅ Liste de souhaits
- ✅ Paiement (Mobile Money, Carte, Cash)
- ✅ Historique des commandes
- ✅ Suivi de livraison en temps réel
- ✅ Système d'évaluation des produits

### Support et Service
- ✅ Retours et remboursements
- ✅ Signalement de problèmes
- ✅ Notifications système
- ✅ Service client

### Design
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Interface moderne et intuitive
- ✅ Animations et transitions fluides
- ✅ Footer avec liens utiles et contacts

---

## 📄 Pages implémentées

| Page | Route | Description |
|------|-------|-------------|
| Accueil | `/` ou `/home` | Page d'accueil avec hero, catégories et produits |
| Connexion | `/login` | Authentification utilisateur |
| Inscription | `/register` | Création de compte |
| Vérification | `/verify` | Vérification email/téléphone |
| Produits | `/products` | Catalogue avec filtres |
| Détail Produit | `/products/:id` | Vue détaillée avec avis |
| Panier | `/cart` | Gestion du panier |
| Liste de souhaits | `/wishlist` | Favoris |
| Profil | `/profile` | Profil utilisateur |
| Commandes | `/orders` | Historique des commandes |
| Suivi | `/orders/:id/tracking` | Suivi de livraison |
| Évaluation | `/orders/:id/review` | Évaluer les produits |
| Paiement | `/payment` | Sélection méthode de paiement |
| Vendeur | `/seller/:name` | Profil du vendeur |
| Récemment vus | `/recently-viewed` | Historique de navigation |
| Retours | `/returns` | Retours et remboursements |
| Signalement | `/signalement` | Signaler un problème |
| 404 | `*` | Page non trouvée |

---

## 🔗 Navigation logique

### Depuis la page d'accueil :
- Cliquer sur un produit → Détail du produit
- Cliquer sur une catégorie → Liste des produits filtrés
- Cliquer sur "Voir le panier" → Page panier
- Cliquer sur le profil → Page profil

### Depuis le détail produit :
- "Ajouter au panier" → Panier mis à jour
- Cliquer sur le vendeur → Profil du vendeur
- Ajouter aux favoris → Wishlist mise à jour

### Depuis le panier :
- "Procéder au paiement" → Page paiement
- Modifier quantités → Mise à jour automatique
- Supprimer un article → Retrait du panier

### Depuis le profil :
- "Commandes" → Historique des commandes
- "Liste de souhaits" → Page wishlist
- "Retour & Remboursement" → Page retours

### Depuis les commandes :
- "Suivre la livraison" → Page de suivi
- "Laisser un avis" → Page d'évaluation
- "Retour & Remboursement" → Formulaire de retour

---

## 📦 Déploiement

Pour construire le projet en vue de la production :

```sh
npm run build
```

---

## 🤝 Contribuer

1. Forkez le repo
2. Créez une branche (`git checkout -b feature/ma-feature`)
3. Commitez vos changements (`git commit -am 'feat: nouvelle fonctionnalité'`)
4. Poussez la branche (`git push origin feature/ma-feature`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT.

---

**Contact** : kom_b@gmail.com  
**Téléphone** : 677 777 777  
**Adresse** : Yaoundé

---