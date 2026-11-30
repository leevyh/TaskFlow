USE taskflow;

-- Requête 1 : tâches non terminées, de la plus récente à la plus ancienne.
SELECT id, titre, date_creation
FROM taches
WHERE terminee = FALSE
ORDER BY date_creation DESC;


-- Requête 2 : titre de chaque tâche avec le nom de sa catégorie (JOIN).
SELECT t.titre, c.nom AS categorie
FROM taches t
JOIN categories c ON t.categorie_id = c.id;


-- Requête 3 : titre, catégorie ET utilisateur propriétaire (double JOIN).
SELECT t.titre, c.nom AS categorie, u.nom AS utilisateur
FROM taches t
JOIN categories c   ON t.categorie_id   = c.id
JOIN utilisateurs u ON t.utilisateur_id = u.id;


-- Requête 4 : tâches dont le titre contient un mot donné (LIKE).
SELECT id, titre
FROM taches
WHERE titre LIKE '%écran%';


-- Requête 5 : nombre total de tâches par catégorie (GROUP BY + COUNT).
SELECT c.nom AS categorie, COUNT(*) AS nombre_taches
FROM taches t
JOIN categories c ON t.categorie_id = c.id
GROUP BY c.id, c.nom
ORDER BY nombre_taches DESC;


-- Requête 6 : nombre de tâches par utilisateur.
SELECT u.nom AS utilisateur, COUNT(*) AS nombre_taches
FROM taches t
JOIN utilisateurs u ON t.utilisateur_id = u.id
GROUP BY u.id, u.nom
ORDER BY nombre_taches DESC;


-- Requête 7 : catégories ayant strictement plus de 2 tâches (HAVING).
SELECT c.nom AS categorie, COUNT(*) AS nombre_taches
FROM taches t
JOIN categories c ON t.categorie_id = c.id
GROUP BY c.id, c.nom
HAVING COUNT(*) > 2
ORDER BY nombre_taches DESC;


-- Requête 8 : marquer une tâche précise comme terminée (UPDATE) — ici « Tester sur téléphone » (id 5).
SELECT id, titre, terminee FROM taches WHERE id = 5;   -- avant : terminee = 0
UPDATE taches
SET terminee = TRUE
WHERE id = 5;
SELECT id, titre, terminee FROM taches WHERE id = 5;   -- après : terminee = 1


-- Requête 9 : supprimer une tâche précise (DELETE), après vérification avec un SELECT — ici « Icônes des onglets » (id 10).
SELECT id, titre FROM taches WHERE id = 10;
DELETE FROM taches
WHERE id = 10;
SELECT COUNT(*) AS nb_taches FROM taches;


-- Requête 10 : ajouter une colonne priorite, valeur par défaut 'normale' (ALTER TABLE).
ALTER TABLE taches
ADD COLUMN priorite VARCHAR(20) NOT NULL DEFAULT 'normale';
DESCRIBE taches;