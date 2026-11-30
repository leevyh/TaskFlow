USE taskflow;

-- 1. Utilisateurs (2)
--    Les mots de passe sont des valeurs factices : ils seront
--    remplacés par des hash bcrypt au TP6.
INSERT INTO utilisateurs (id, nom, email, mot_de_passe, date_creation) VALUES
  (1, 'Alice Martin',  'alice.martin@example.com',  'mdp_a_hasher_alice', '2026-11-01 08:30:00'),
  (2, 'Bruno Durand',  'bruno.durand@example.com',  'mdp_a_hasher_bruno', '2026-11-01 09:15:00');

-- 2. Catégories (4) — couleurs reprises de l'application (styles/couleurs.js)
INSERT INTO categories (id, nom, couleur) VALUES
  (1, 'Design', '#71D2E3'),
  (2, 'Dev',    '#44445A'),
  (3, 'Setup',  '#4CAF50'),
  (4, 'QA',     '#D94A45');

-- 3. Tâches (12)
--    Répartition voulue pour tester les requêtes :
--      - par catégorie   : Dev 5, Design 3, Setup 2, QA 2  (HAVING > 2 → Dev, Design)
--      - par utilisateur : Alice 7, Bruno 5
--      - 7 terminées, 5 non terminées
--      - 3 titres contiennent « Écran » (recherche LIKE)
INSERT INTO taches (id, titre, description, terminee, date_creation, utilisateur_id, categorie_id) VALUES
  (1,  'Créer la maquette',              'Maquette des écrans principaux sur Figma.',      TRUE,  '2026-11-02 09:00:00', 1, 1),
  (2,  'Installer Expo',                 'Créer le projet avec create-expo-app.',          TRUE,  '2026-11-03 10:30:00', 1, 3),
  (3,  'Composant TacheCard',            'Carte réutilisable affichant une tâche.',        TRUE,  '2026-11-04 14:00:00', 1, 2),
  (4,  'Écran d''accueil',               'Liste des tâches avec FlatList.',                TRUE,  '2026-11-05 16:45:00', 1, 2),
  (5,  'Tester sur téléphone',           'Vérifier le rendu dans Expo Go.',                FALSE, '2026-11-09 11:20:00', 1, 4),
  (6,  'Écran d''ajout de tâche',        'Formulaire avec deux TextInput contrôlés.',      TRUE,  '2026-11-10 09:40:00', 2, 2),
  (7,  'Écran de détail',                'Afficher la tâche reçue via route.params.',      FALSE, '2026-11-12 15:10:00', 2, 2),
  (8,  'Choisir la palette de couleurs', NULL,                                             TRUE,  '2026-11-13 10:00:00', 2, 1),
  (9,  'Configurer React Navigation',    'Stack Navigator imbriqué dans un Tab Navigator.', TRUE, '2026-11-16 13:25:00', 2, 3),
  (10, 'Icônes des onglets',             NULL,                                             FALSE, '2026-11-20 17:05:00', 1, 1),
  (11, 'Tester la navigation',           'Parcourir les 4 écrans et les retours.',         FALSE, '2026-11-23 10:50:00', 2, 4),
  (12, 'Préparer la soutenance',         'Slides et démonstration de l''application.',     FALSE, '2026-11-27 18:00:00', 1, 2);

-- 4. Vérification rapide
SELECT COUNT(*) AS nb_utilisateurs FROM utilisateurs;
SELECT COUNT(*) AS nb_categories   FROM categories;
SELECT COUNT(*) AS nb_taches       FROM taches;
SELECT * FROM taches;
