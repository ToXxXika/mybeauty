// Middleware d'authentification admin
const ADMIN_PASSWORD = 'admin2024';
const ADMIN_TOKEN = Buffer.from(`admin:${ADMIN_PASSWORD}`).toString('base64');

function adminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Accès non autorisé. Token manquant.' });
  }

  const token = authHeader.split(' ')[1];
  
  if (token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Token invalide.' });
  }

  next();
}

module.exports = { adminAuth, ADMIN_TOKEN };
