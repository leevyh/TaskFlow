require('dotenv').config({ quiet: true });

const os = require('os');
const cors = require('cors');
const express = require('express');

const pool = require('./db');
const tachesRouter = require('./routes/taches');
const categoriesRouter = require('./routes/categories');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// --- Middlewares ---
app.use(cors());          // autorise l'app (web / Expo) à appeler l'API
app.use(express.json());  // lit le body JSON des requêtes POST / PUT

// --- Routes ---
app.get('/', (req, res) => {
  res.json({ message: 'API TaskFlow opérationnelle' });
});

app.use('/api/taches', tachesRouter);
app.use('/api/categories', categoriesRouter);

// Route inconnue → 404
app.use((req, res) => {
  res.status(404).json({ erreur: 'Route introuvable.' });
});

// Erreur non prévue (ex. MySQL arrêté)
app.use((erreur, req, res, next) => {
  if (erreur.type === 'entity.parse.failed') {
    return res.status(400).json({ erreur: 'JSON invalide.' });
  }
  console.error(erreur);
  res.status(500).json({ erreur: 'Erreur interne du serveur.' });
});

// Adresses IP locales : c'est l'une d'elles que l'app mobile utilisera (pas "localhost").
function adressesLocales() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((adresse) => adresse && adresse.family === 'IPv4' && !adresse.internal)
    .map((adresse) => adresse.address);
}

// --- Démarrage ---
async function demarrer() {
  try {
    await pool.query('SELECT 1');
    console.log(`Connecté à MySQL (base "${process.env.DB_NAME}")`);
  } catch (erreur) {
    console.error('Connexion à MySQL impossible :', erreur.message);
    console.error('Vérifiez que MySQL est démarré et que le fichier .env est correct.');
    process.exit(1);
  }

  // 0.0.0.0 : écoute sur toutes les interfaces, pour que le téléphone puisse joindre l'API.
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`API TaskFlow démarrée sur http://localhost:${PORT}`);
    adressesLocales().forEach((ip) => console.log(`  depuis le téléphone : http://${ip}:${PORT}`));
  });
}

demarrer();
