-- ===== BASE DE DONNÉES ALBAN-LARM =====
-- Création de la base de données
CREATE DATABASE IF NOT EXISTS alban_larm CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE alban_larm;

-- ===== TABLE UTILISATEURS =====
CREATE TABLE IF NOT EXISTS utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===== TABLE PROFIL =====
CREATE TABLE IF NOT EXISTS profil (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  avatar VARCHAR(50) DEFAULT 'default',
  photo LONGBLOB,
  nom VARCHAR(255),
  objectif TEXT,
  ville VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
  UNIQUE KEY (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===== TABLE TÂCHES =====
CREATE TABLE IF NOT EXISTS taches (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  tache VARCHAR(255) NOT NULL,
  heure TIME NOT NULL,
  date DATE NOT NULL,
  categorie VARCHAR(50),
  artiste VARCHAR(100),
  note TEXT,
  priorite VARCHAR(50) DEFAULT 'normal',
  repetition VARCHAR(50) DEFAULT 'none',
  done BOOLEAN DEFAULT FALSE,
  alerte_envoyee_a TIMESTAMP NULL,
  date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
  INDEX (user_id, date),
  INDEX (user_id, done)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===== TABLE PARAMÈTRES =====
CREATE TABLE IF NOT EXISTS parametres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  theme VARCHAR(50) DEFAULT 'dark',
  langue VARCHAR(10) DEFAULT 'fr',
  notifications_activees BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
  UNIQUE KEY (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===== CRÉER UN UTILISATEUR DEMO =====
INSERT INTO utilisateurs (email, password_hash) VALUES 
('demo@alban-larm.com', '$2y$10$demo_hash_placeholder_do_not_use_in_production');

-- Récupérer l'ID de l'utilisateur pour les insertions suivantes
SET @user_id = LAST_INSERT_ID();

-- Insérer un profil demo
INSERT INTO profil (user_id, avatar, nom, objectif, ville) VALUES 
(@user_id, 'default', 'Alban', 'Organiser mon temps musical', 'Paris');

-- Insérer des paramètres demo
INSERT INTO parametres (user_id, theme, langue) VALUES 
(@user_id, 'dark', 'fr');
