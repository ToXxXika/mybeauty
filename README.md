# mybeauty.tn — Cosmétiques de Luxe

Application e-commerce full-stack : **Express (backend)** + **Next.js/React (frontend)**

## Démarrage rapide

### 1. Backend (port 5000)
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend (port 3000)
```bash
cd frontend
npm install
npm run dev
```

Ouvrir : **http://localhost:3000**

---

## Pages disponibles

| Route | Description |
|-------|-------------|
| `/` | Accueil avec hero 3D Three.js |
| `/boutique` | Catalogue avec filtres catégorie |
| `/produit/:id` | Fiche produit complète |
| `/panier` | Panier (persisté localStorage) |
| `/commande` | Formulaire commande 2 étapes |
| `/commande/confirmation` | Confirmation avec confettis |
| `/a-propos` | Histoire de la marque |
| `/admin` | Dashboard admin (mot de passe : `admin2024`) |

## API Backend

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/products` | Liste des produits |
| GET | `/api/products/:id` | Détail produit + avis |
| POST | `/api/orders` | Créer une commande |
| POST | `/api/admin/login` | Connexion admin |
| GET | `/api/admin/stats` | Statistiques (auth) |
| GET | `/api/orders` | Toutes les commandes (auth) |
| PATCH | `/api/orders/:id/status` | Changer statut (auth) |
| POST | `/api/products` | Créer produit (auth) |
| PUT | `/api/products/:id` | Modifier produit (auth) |
| DELETE | `/api/products/:id` | Supprimer produit (auth) |
