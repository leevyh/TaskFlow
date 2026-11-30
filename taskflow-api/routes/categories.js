const express = require('express');

const pool = require('../db');

const router = express.Router();

// GET /api/categories — liste des catégories, pour le formulaire d'ajout de l'app.
router.get('/', async (req, res) => {
  const [lignes] = await pool.query('SELECT id, nom, couleur FROM categories ORDER BY nom');
  res.json(lignes);
});

module.exports = router;
