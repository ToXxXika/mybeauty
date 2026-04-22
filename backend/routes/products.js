// Routes produits
const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { adminAuth } = require('../middleware/auth');

// GET /api/products — Liste tous les produits (avec filtre catégorie)
router.get('/', (req, res) => {
  const { category } = req.query;
  const products = store.getAllProducts(category || null);
  res.json(products);
});

// GET /api/products/:id — Détail d'un produit
router.get('/:id', (req, res) => {
  const product = store.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Produit introuvable.' });
  }
  
  // Inclure les avis clients
  const reviews = store.getReviewsByProductId(req.params.id);
  res.json({ ...product, reviews });
});

// POST /api/products — Créer un produit (admin)
router.post('/', adminAuth, (req, res) => {
  const { name, category, price, description, stock, badge } = req.body;
  
  if (!name || !category || !price || !description || stock === undefined) {
    return res.status(400).json({ error: 'Champs requis manquants : name, category, price, description, stock.' });
  }

  const validCategories = ['visage', 'levres', 'yeux', 'parfums', 'soins'];
  if (!validCategories.includes(category)) {
    return res.status(400).json({ error: `Catégorie invalide. Valeurs acceptées : ${validCategories.join(', ')}` });
  }

  const product = store.createProduct({
    name,
    category,
    price: parseFloat(price),
    description,
    stock: parseInt(stock),
    badge: badge || null,
    ingredients: req.body.ingredients || '',
    instructions: req.body.instructions || '',
    variants: req.body.variants || []
  });

  res.status(201).json(product);
});

// PUT /api/products/:id — Modifier un produit (admin)
router.put('/:id', adminAuth, (req, res) => {
  const updated = store.updateProduct(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Produit introuvable.' });
  }
  res.json(updated);
});

// DELETE /api/products/:id — Supprimer un produit (admin)
router.delete('/:id', adminAuth, (req, res) => {
  const success = store.deleteProduct(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Produit introuvable.' });
  }
  res.json({ message: 'Produit supprimé avec succès.' });
});

module.exports = router;
