const express = require('express');

const pool = require('../db');

const router = express.Router();

// Requête de base : la tâche avec le nom de sa catégorie (LEFT JOIN, car la catégorie est facultative).
const SELECT_TACHES = `
  SELECT t.id, t.titre, t.description, t.terminee, t.date_creation,
         t.utilisateur_id, t.categorie_id, c.nom AS categorie
  FROM taches t
  LEFT JOIN categories c ON t.categorie_id = c.id
`;

// MySQL renvoie terminee sous forme 0/1 : on le convertit en vrai booléen pour l'app.
function formaterTache(tache) {
  return { ...tache, terminee: Boolean(tache.terminee) };
}

// Vérifie que :id est un entier positif.
function lireId(req) {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Valide les champs reçus dans le body.
// "creation" = true pour POST (titre obligatoire), false pour PUT (tout est facultatif).
function validerTache(body, creation) {
  const erreurs = [];

  if (creation || body.titre !== undefined) {
    if (typeof body.titre !== 'string' || body.titre.trim() === '') {
      erreurs.push('Le titre est obligatoire.');
    } else if (body.titre.trim().length > 200) {
      erreurs.push('Le titre ne doit pas dépasser 200 caractères.');
    }
  }
  if (body.description !== undefined && body.description !== null && typeof body.description !== 'string') {
    erreurs.push('La description doit être un texte.');
  }
  if (body.terminee !== undefined && typeof body.terminee !== 'boolean') {
    erreurs.push('Le champ terminee doit être true ou false.');
  }
  if (body.categorie_id !== undefined && body.categorie_id !== null && !Number.isInteger(body.categorie_id)) {
    erreurs.push('categorie_id doit être un entier ou null.');
  }
  if (body.utilisateur_id !== undefined && !Number.isInteger(body.utilisateur_id)) {
    erreurs.push('utilisateur_id doit être un entier.');
  }

  return erreurs;
}

// Clé étrangère invalide (catégorie ou utilisateur inexistant)
function estErreurCleEtrangere(erreur) {
  return erreur.code === 'ER_NO_REFERENCED_ROW_2';
}

// GET /api/taches — liste complète, la plus récente en premier.
router.get('/', async (req, res) => {
  const [lignes] = await pool.query(`${SELECT_TACHES} ORDER BY t.date_creation DESC, t.id DESC`);
  res.json(lignes.map(formaterTache));
});

// GET /api/taches/:id — détail d'une tâche, 404 si elle n'existe pas.
router.get('/:id', async (req, res) => {
  const id = lireId(req);
  if (!id) {
    return res.status(400).json({ erreur: 'Identifiant invalide.' });
  }

  const [lignes] = await pool.query(`${SELECT_TACHES} WHERE t.id = ?`, [id]);
  if (lignes.length === 0) {
    return res.status(404).json({ erreur: 'Tâche introuvable.' });
  }
  res.json(formaterTache(lignes[0]));
});

// POST /api/taches — crée une tâche, 201 + la tâche créée ; 400 si les champs sont invalides.
router.post('/', async (req, res) => {
  const body = req.body ?? {};
  const erreurs = validerTache(body, true);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreur: erreurs.join(' ') });
  }

  const { titre, description = null, terminee = false, categorie_id = null } = body;
  const utilisateurId = body.utilisateur_id ?? 1;

  try {
    const [resultat] = await pool.query(
      `INSERT INTO taches (titre, description, terminee, utilisateur_id, categorie_id)
       VALUES (?, ?, ?, ?, ?)`,
      [titre.trim(), description, terminee, utilisateurId, categorie_id]
    );

    const [lignes] = await pool.query(`${SELECT_TACHES} WHERE t.id = ?`, [resultat.insertId]);
    res.status(201).json(formaterTache(lignes[0]));
  } catch (erreur) {
    if (estErreurCleEtrangere(erreur)) {
      return res.status(400).json({ erreur: 'Catégorie ou utilisateur inexistant.' });
    }
    throw erreur;
  }
});

// PUT /api/taches/:id — met à jour les champs envoyés (titre, description, terminee, categorie_id).
router.put('/:id', async (req, res) => {
  const id = lireId(req);
  if (!id) {
    return res.status(400).json({ erreur: 'Identifiant invalide.' });
  }

  const body = req.body ?? {};
  const erreurs = validerTache(body, false);
  if (erreurs.length > 0) {
    return res.status(400).json({ erreur: erreurs.join(' ') });
  }

  const champsModifiables = ['titre', 'description', 'terminee', 'categorie_id'];
  const champs = champsModifiables.filter((champ) => body[champ] !== undefined);
  if (champs.length === 0) {
    return res.status(400).json({ erreur: 'Aucun champ à modifier.' });
  }

  const valeurs = champs.map((champ) => (champ === 'titre' ? body.titre.trim() : body[champ]));
  const affectations = champs.map((champ) => `${champ} = ?`).join(', ');

  try {
    const [resultat] = await pool.query(`UPDATE taches SET ${affectations} WHERE id = ?`, [...valeurs, id]);
    if (resultat.affectedRows === 0) {
      return res.status(404).json({ erreur: 'Tâche introuvable.' });
    }

    const [lignes] = await pool.query(`${SELECT_TACHES} WHERE t.id = ?`, [id]);
    res.json(formaterTache(lignes[0]));
  } catch (erreur) {
    if (estErreurCleEtrangere(erreur)) {
      return res.status(400).json({ erreur: 'Catégorie inexistante.' });
    }
    throw erreur;
  }
});

// DELETE /api/taches/:id — supprime la tâche, 204 (sans contenu) ; 404 si elle n'existe pas.
router.delete('/:id', async (req, res) => {
  const id = lireId(req);
  if (!id) {
    return res.status(400).json({ erreur: 'Identifiant invalide.' });
  }

  const [resultat] = await pool.query('DELETE FROM taches WHERE id = ?', [id]);
  if (resultat.affectedRows === 0) {
    return res.status(404).json({ erreur: 'Tâche introuvable.' });
  }
  res.status(204).end();
});

module.exports = router;
