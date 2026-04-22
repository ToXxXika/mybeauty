// Boutique de données en mémoire avec persistance fichier JSON
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_FILE = path.join(__dirname, 'db.json');

// Produits initiaux mybeauty.tn
const INITIAL_PRODUCTS = [
  {
    id: '1',
    name: 'Sérum Éclat Doré',
    category: 'visage',
    price: 89.90,
    description: 'Un sérum luxueux enrichi en or 24 carats et en vitamine C pour un teint lumineux et unifié. Sa texture légère pénètre instantanément pour révéler la beauté naturelle de votre peau.',
    ingredients: 'Aqua, Niacinamide, Gold (or 24K), Ascorbic Acid, Hyaluronic Acid, Retinol, Peptides, Glycerin',
    instructions: 'Appliquer matin et soir sur peau propre. Déposer 3-4 gouttes sur le visage et le cou en massages circulaires ascendants.',
    badge: 'Bestseller',
    stock: 45,
    variants: [
      { name: 'Formule Normale', color: '#d4a853' },
      { name: 'Formule Sensible', color: '#e8b4cb' }
    ]
  },
  {
    id: '2',
    name: 'Rouge à Lèvres Velours Minuit',
    category: 'levres',
    price: 34.90,
    description: 'Une formule velours longue tenue jusqu\'à 12 heures. Riche en hydratants naturels, il sublime les lèvres d\'une couleur intense et satinée sans dessécher.',
    ingredients: 'Isododecane, Dimethicone, Ricinus Communis Seed Oil, Tocopheryl Acetate, Aloe Vera',
    instructions: 'Appliquer directement sur les lèvres en partant du centre. Pour un résultat précis, utiliser avec un crayon lèvres assorti.',
    badge: 'Nouveau',
    stock: 62,
    variants: [
      { name: 'Rouge Passion', color: '#c41e3a' },
      { name: 'Rose Nude', color: '#d4a0a0' },
      { name: 'Bordeaux Profond', color: '#6d1a36' },
      { name: 'Corail Sunset', color: '#e8734a' }
    ]
  },
  {
    id: '3',
    name: 'Palette Yeux Sahara Gold',
    category: 'yeux',
    price: 67.50,
    description: 'Une palette de 12 ombres à paupières aux teintes désertiques inspirées des dunes dorées de Sahara. Du matte au scintillant, créez tous vos regards.',
    ingredients: 'Talc, Mica, Magnesium Stearate, Silica, Dimethicone, Parabens-free',
    instructions: 'Appliquer avec un pinceau plat pour les couleurs mates. Utiliser un pinceau estompeur pour les nuances de transition.',
    badge: 'Bestseller',
    stock: 28,
    variants: [
      { name: 'Édition Or', color: '#d4a853' },
      { name: 'Édition Bronze', color: '#8B6914' }
    ]
  },
  {
    id: '4',
    name: 'Eau de Parfum Jasmin de Carthage',
    category: 'parfums',
    price: 145.00,
    description: 'Un voyage olfactif au cœur des jardins de Carthage. Notes de tête : bergamote et mandarine. Cœur : jasmin tunisien, rose de mai. Fond : musc blanc, bois de santal.',
    ingredients: 'Alcohol Denat., Aqua, Parfum, Benzyl Benzoate, Linalool, Limonene, Citronellol',
    instructions: 'Vaporiser sur les poignets, le cou et derrière les oreilles. Ne pas frotter après application pour préserver les notes olfactives.',
    badge: 'Bestseller',
    stock: 20,
    variants: [
      { name: '50ml', color: '#fdf6f0' },
      { name: '100ml', color: '#e8b4cb' }
    ]
  },
  {
    id: '5',
    name: 'Crème Hydratante Rose & Argan',
    category: 'soins',
    price: 54.90,
    description: 'Une crème riche en huile d\'argan du Maroc et en eau de rose de Kairouan. Nourrit intensément, répare la barrière cutanée et laisse la peau douce comme du velours pendant 24h.',
    ingredients: 'Aqua, Argania Spinosa Kernel Oil, Rosa Damascena Flower Water, Shea Butter, Ceramides, Hyaluronic Acid',
    instructions: 'Appliquer le matin et/ou le soir sur peau propre. Masser doucement jusqu\'à absorption complète.',
    badge: 'Nouveau',
    stock: 38,
    variants: [
      { name: 'Peau Normale', color: '#e8b4cb' },
      { name: 'Peau Sèche', color: '#d4a853' }
    ]
  },
  {
    id: '6',
    name: 'Mascara Volume Extrême Noir',
    category: 'yeux',
    price: 29.90,
    description: 'Un mascara gainant et volumisant qui multiplie le volume des cils par 10 dès la première application. Sa formule waterproof tient 24 heures sans bavure.',
    ingredients: 'Aqua, Beeswax, Carnauba Wax, Iron Oxides, Panthenol, Vitamin E',
    instructions: 'Appliquer en zigzag depuis la racine jusqu\'aux pointes des cils. Attendre 30 secondes entre chaque couche.',
    badge: null,
    stock: 75,
    variants: [
      { name: 'Noir Intense', color: '#0a0a0a' },
      { name: 'Brun Chocolat', color: '#3d1f00' }
    ]
  },
  {
    id: '7',
    name: 'Fond de Teint Satin Naturel',
    category: 'visage',
    price: 72.00,
    description: 'Un fond de teint longue durée avec finish satin naturel. Couvrance modulable, de légère à complète. Enrichi en acide hyaluronique pour hydrater tout au long de la journée.',
    ingredients: 'Cyclopentasiloxane, Dimethicone, Aqua, Glycerin, Hyaluronic Acid, SPF 20',
    instructions: 'Appliquer au pinceau, éponge ou directement avec les doigts. Partir du centre du visage vers l\'extérieur.',
    badge: 'Nouveau',
    stock: 33,
    variants: [
      { name: 'Beige Clair', color: '#f5deb3' },
      { name: 'Beige Naturel', color: '#d2b48c' },
      { name: 'Caramel', color: '#c68642' },
      { name: 'Miel', color: '#e8b04b' }
    ]
  },
  {
    id: '8',
    name: 'Huile Précieuse Corps Ambre & Vanille',
    category: 'soins',
    price: 48.50,
    description: 'Une huile sèche luxueuse aux effluves d\'ambre et de vanille de Madagascar. Absorbe rapidement, laisse la peau satinée et délicatement parfumée. Idéale comme rituel beauté du soir.',
    ingredients: 'Prunus Amygdalus Dulcis Oil, Argania Spinosa Oil, Vanilla Planifolia Extract, Amber Extract, Tocopherol',
    instructions: 'Appliquer sur corps humide après la douche pour une absorption optimale. Masser en mouvements circulaires.',
    badge: 'Bestseller',
    stock: 42,
    variants: [
      { name: 'Ambre Doré', color: '#d4a853' },
      { name: 'Vanille Rose', color: '#e8b4cb' }
    ]
  },
  {
    id: '9',
    name: 'Gloss Lèvres Crystal Kiss',
    category: 'levres',
    price: 22.90,
    description: 'Un gloss ultra-brillant effet 3D qui donne du volume et de l\'éclat. Sa formule confort s\'applique en une touche pour des lèvres pulpeuses et lumineuses.',
    ingredients: 'Polyisobutene, Ricinus Communis Oil, Bis-Diglyceryl Polyacyladipate-2, Mica, Silica',
    instructions: 'Appliquer seul ou sur un rouge à lèvres pour intensifier la brillance. Réappliquer selon les besoins.',
    badge: 'Nouveau',
    stock: 88,
    variants: [
      { name: 'Crystal Clear', color: '#fdf6f0' },
      { name: 'Rose Champagne', color: '#e8b4cb' },
      { name: 'Nude Beige', color: '#c9a882' }
    ]
  },
  {
    id: '10',
    name: 'Parfum Oud Royale',
    category: 'parfums',
    price: 189.00,
    description: 'Un parfum oriental d\'exception inspiré des souks de Tunis. L\'oud précieux des forêts d\'Asie se marie au safran, à la rose et au musc pour une signature olfactive unique.',
    ingredients: 'Alcohol Denat., Aqua, Parfum, Agarwood (Oud), Saffron, Rosa Centifolia, Musk',
    instructions: 'Vaporiser généreusement sur les zones de pulsation. Une seule application suffit pour toute la journée.',
    badge: 'Bestseller',
    stock: 15,
    variants: [
      { name: '30ml', color: '#8B6914' },
      { name: '75ml', color: '#d4a853' }
    ]
  },
  {
    id: '11',
    name: 'Eyeliner Precision Noire',
    category: 'yeux',
    price: 24.90,
    description: 'Un eyeliner feutre à pointe ultra-fine pour un tracé précis et infaillible. Formule waterproof, résiste à l\'eau et à l\'humidité pendant 24 heures.',
    ingredients: 'Aqua, Acrylates Copolymer, Iron Oxides (CI 77499), Phenoxyethanol, Propylene Glycol',
    instructions: 'Tracer une ligne fine au ras des cils. Pour un trait plus épais, repasser une seconde fois. Laisser sécher 30 secondes.',
    badge: null,
    stock: 95,
    variants: [
      { name: 'Noir Absolu', color: '#0a0a0a' }
    ]
  },
  {
    id: '12',
    name: 'Masque Purifiant Argile & Charbon',
    category: 'soins',
    price: 38.90,
    description: 'Un masque detoxifiant à l\'argile blanche et au charbon actif. Élimine les impuretés, resserre les pores et laisse la peau nette, purifiée et visiblement plus lisse.',
    ingredients: 'Aqua, Kaolin, Charcoal Powder, Zinc Oxide, Salicylic Acid, Tea Tree Oil, Aloe Vera',
    instructions: 'Appliquer une couche uniforme sur visage propre. Laisser poser 10-15 minutes. Rincer à l\'eau tiède.',
    badge: 'Nouveau',
    stock: 51,
    variants: [
      { name: 'Formule Standard', color: '#333333' }
    ]
  }
];

// Avis clients fictifs
const INITIAL_REVIEWS = {
  '1': [
    { id: 'r1', author: 'Yasmine B.', rating: 5, comment: 'Ce sérum a transformé ma peau en seulement 2 semaines ! Mon teint est beaucoup plus lumineux et unifié.', date: '2026-03-15' },
    { id: 'r2', author: 'Meriem K.', rating: 5, comment: 'Produit de qualité exceptionnelle. Je l\'utilise matin et soir depuis un mois et les résultats sont visibles.', date: '2026-02-28' },
    { id: 'r3', author: 'Sonia A.', rating: 4, comment: 'Très bon sérum, texture légère et agréable. Je recommande vivement !', date: '2026-02-10' }
  ],
  '4': [
    { id: 'r4', author: 'Amira T.', rating: 5, comment: 'Le parfum est absolument divin ! Les notes de jasmin tunisien sont authentiques et envoûtantes.', date: '2026-04-01' },
    { id: 'r5', author: 'Nour E.', rating: 5, comment: 'Livraison rapide et parfum sublime. Ma nouvelle signature olfactive !', date: '2026-03-20' },
    { id: 'r6', author: 'Ines M.', rating: 4, comment: 'Magnifique parfum, tient très bien toute la journée. Un vrai luxe accessible.', date: '2026-03-05' }
  ]
};

// Initialise le fichier DB si inexistant
function initDB() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      products: INITIAL_PRODUCTS,
      orders: [],
      reviews: INITIAL_REVIEWS
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

// Lit la base de données
function readDB() {
  initDB();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

// Écrit dans la base de données
function writeDB(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// === Fonctions Produits ===
function getAllProducts(category = null) {
  const db = readDB();
  if (category) {
    return db.products.filter(p => p.category === category);
  }
  return db.products;
}

function getProductById(id) {
  const db = readDB();
  return db.products.find(p => p.id === id) || null;
}

function createProduct(data) {
  const db = readDB();
  const product = { id: uuidv4(), ...data };
  db.products.push(product);
  writeDB(db);
  return product;
}

function updateProduct(id, data) {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === id);
  if (index === -1) return null;
  db.products[index] = { ...db.products[index], ...data };
  writeDB(db);
  return db.products[index];
}

function deleteProduct(id) {
  const db = readDB();
  const index = db.products.findIndex(p => p.id === id);
  if (index === -1) return false;
  db.products.splice(index, 1);
  writeDB(db);
  return true;
}

// === Fonctions Commandes ===
function getAllOrders() {
  const db = readDB();
  return db.orders;
}

function getOrderById(id) {
  const db = readDB();
  return db.orders.find(o => o.id === id) || null;
}

function createOrder(data) {
  const db = readDB();
  const orderNumber = 'MB-' + Date.now().toString().slice(-6) + '-' + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  const order = {
    id: uuidv4(),
    orderNumber,
    status: 'En attente',
    createdAt: new Date().toISOString(),
    ...data
  };
  db.orders.push(order);
  writeDB(db);
  return order;
}

function updateOrderStatus(id, status) {
  const db = readDB();
  const index = db.orders.findIndex(o => o.id === id);
  if (index === -1) return null;
  db.orders[index].status = status;
  writeDB(db);
  return db.orders[index];
}

// === Fonctions Avis ===
function getReviewsByProductId(productId) {
  const db = readDB();
  return db.reviews[productId] || [];
}

// === Statistiques Admin ===
function getStats() {
  const db = readDB();
  const today = new Date().toISOString().split('T')[0];
  const todaysOrders = db.orders.filter(o => o.createdAt.startsWith(today));
  const todaysRevenue = todaysOrders.reduce((sum, o) => sum + o.total, 0);
  
  // Clients uniques
  const clients = {};
  db.orders.forEach(o => {
    const key = o.customer.phone;
    if (!clients[key]) {
      clients[key] = { ...o.customer, orders: 0, total: 0 };
    }
    clients[key].orders++;
    clients[key].total += o.total;
  });

  return {
    totalOrders: db.orders.length,
    todaysRevenue: todaysRevenue.toFixed(2),
    activeProducts: db.products.length,
    totalClients: Object.keys(clients).length,
    clients: Object.values(clients)
  };
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  getReviewsByProductId,
  getStats
};
