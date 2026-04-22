// Routes admin
const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { adminAuth, ADMIN_TOKEN } = require('../middleware/auth');

// POST /api/admin/login — Authentification admin
router.post('/login', (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: 'Mot de passe requis.' });
  }

  if (password !== 'admin2024') {
    return res.status(401).json({ error: 'Mot de passe incorrect.' });
  }

  res.json({ token: ADMIN_TOKEN, message: 'Connexion admin réussie.' });
});

// GET /api/admin/stats — Statistiques générales (admin)
router.get('/stats', adminAuth, (req, res) => {
  const stats = store.getStats();
  res.json(stats);
});

// GET /api/admin/clients — Liste des clients (admin)
router.get('/clients', adminAuth, (req, res) => {
  const stats = store.getStats();
  res.json(stats.clients);
});

module.exports = router;
