// Routes commandes
const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { adminAuth } = require('../middleware/auth');

// POST /api/orders — Créer une commande
router.post('/', (req, res) => {
  const { items, customer, subtotal, shipping, total } = req.body;

  // Validation des données client
  if (!customer || !customer.firstName || !customer.lastName || !customer.phone || !customer.address || !customer.city) {
    return res.status(400).json({ error: 'Informations client incomplètes.' });
  }

  // Validation du téléphone tunisien
  const phoneRegex = /^(\+216|00216)?[2-9]\d{7}$/;
  const cleanPhone = customer.phone.replace(/\s/g, '');
  if (!phoneRegex.test(cleanPhone)) {
    return res.status(400).json({ error: 'Numéro de téléphone invalide. Format attendu : +216XXXXXXXX' });
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Le panier est vide.' });
  }

  const order = store.createOrder({
    items,
    customer,
    subtotal: parseFloat(subtotal),
    shipping: parseFloat(shipping),
    total: parseFloat(total)
  });

  res.status(201).json(order);
});

// GET /api/orders — Liste toutes les commandes (admin)
router.get('/', adminAuth, (req, res) => {
  const orders = store.getAllOrders();
  res.json(orders);
});

// GET /api/orders/:id — Détail d'une commande (admin)
router.get('/:id', adminAuth, (req, res) => {
  const order = store.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Commande introuvable.' });
  }
  res.json(order);
});

// PATCH /api/orders/:id/status — Changer le statut d'une commande (admin)
router.patch('/:id/status', adminAuth, (req, res) => {
  const { status } = req.body;
  const validStatuses = ['En attente', 'Confirmée', 'Expédiée', 'Livrée'];
  
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Statut invalide. Valeurs acceptées : ${validStatuses.join(', ')}` });
  }

  const updated = store.updateOrderStatus(req.params.id, status);
  if (!updated) {
    return res.status(404).json({ error: 'Commande introuvable.' });
  }
  res.json(updated);
});

module.exports = router;
