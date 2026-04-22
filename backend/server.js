// Serveur Express principal — mybeauty.tn API
const express = require('express');
const cors = require('cors');
const path = require('path');

const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const adminRouter = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// === Middlewares ===
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// === Routes API ===
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/admin', adminRouter);

// Route de santé
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'mybeauty.tn API en ligne', timestamp: new Date().toISOString() });
});

// Gestion des routes inconnues
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable.' });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error('Erreur serveur :', err.message);
  res.status(500).json({ error: 'Erreur interne du serveur.' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`✨ mybeauty.tn API démarrée sur http://localhost:${PORT}`);
  console.log(`📦 Endpoints disponibles :`);
  console.log(`   GET  /api/products`);
  console.log(`   GET  /api/products/:id`);
  console.log(`   POST /api/orders`);
  console.log(`   POST /api/admin/login`);
  console.log(`   GET  /api/admin/stats  (authentifié)`);
});
