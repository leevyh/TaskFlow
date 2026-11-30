-- 1. Création et sélection de la base
--    utf8mb4 : gère tous les caractères (accents, emojis).
CREATE DATABASE IF NOT EXISTS taskflow
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE taskflow;

-- Permet de relancer le script : on supprime les tables dans l'ordre
-- inverse de création (taches d'abord, car elle référence les deux autres).
-- ⚠ Supprime aussi les données existantes.
DROP TABLE IF EXISTS taches;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS utilisateurs;

-- 2. Table utilisateurs
CREATE TABLE utilisateurs (
  id            INT          NOT NULL AUTO_INCREMENT,
  nom           VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL,
  mot_de_passe  VARCHAR(255) NOT NULL,   -- 255 : assez pour un hash bcrypt (TP6)
  date_creation DATETIME     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT uq_utilisateurs_email UNIQUE (email)
) ENGINE = InnoDB;

-- 3. Table categories
CREATE TABLE categories (
  id      INT         NOT NULL AUTO_INCREMENT,
  nom     VARCHAR(50) NOT NULL,
  couleur VARCHAR(7)  DEFAULT NULL,      -- code hexadécimal, ex. '#71D2E3'
  PRIMARY KEY (id),
  CONSTRAINT uq_categories_nom UNIQUE (nom)
) ENGINE = InnoDB;

-- 4. Table taches (créée en dernier : elle référence utilisateurs et categories)
CREATE TABLE taches (
  id             INT          NOT NULL AUTO_INCREMENT,
  titre          VARCHAR(200) NOT NULL,
  description    TEXT,
  terminee       BOOLEAN      DEFAULT FALSE,              -- BOOLEAN = TINYINT(1)
  date_creation  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  utilisateur_id INT          NOT NULL,                   -- une tâche a toujours un propriétaire
  categorie_id   INT          DEFAULT NULL,               -- la catégorie est facultative
  PRIMARY KEY (id),
  -- Si un utilisateur est supprimé, ses tâches le sont aussi.
  CONSTRAINT fk_taches_utilisateur
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs (id)
    ON DELETE CASCADE,
  -- Si une catégorie est supprimée, les tâches restent, sans catégorie.
  CONSTRAINT fk_taches_categorie
    FOREIGN KEY (categorie_id) REFERENCES categories (id)
    ON DELETE SET NULL
) ENGINE = InnoDB;

-- 5. Vérification de la structure
DESCRIBE utilisateurs;
DESCRIBE categories;
DESCRIBE taches;
