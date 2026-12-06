-- ============================================================================
-- SKYWORLD CAMBODIA - MYSQL DATABASE SCHEMA
-- ============================================================================
CREATE DATABASE IF NOT EXISTS skyworld_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE skyworld_db;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tag VARCHAR(60) NOT NULL,
  title VARCHAR(120) NOT NULL,
  kh_title VARCHAR(160),
  price_usd DECIMAL(12, 2) NOT NULL,
  area_sqm INT NOT NULL,
  floors INT NOT NULL DEFAULT 2,
  bedrooms INT NOT NULL DEFAULT 3,
  bathrooms INT NOT NULL DEFAULT 3,
  location VARCHAR(140) NOT NULL,
  image_url TEXT,
  description TEXT,
  model_3d_config JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS quotes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_name VARCHAR(120) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  project_type VARCHAR(120) NOT NULL,
  budget_usd DECIMAL(12, 2) NOT NULL,
  location VARCHAR(140) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (tag, title, kh_title, price_usd, area_sqm, floors, bedrooms, bathrooms, location, description, model_3d_config)
VALUES
  ('Luxury Villa', 'Modern Villa', 'វីឡាទំនើបប្រណីត', 120000.00, 320, 2, 4, 5, 'Chroy Changvar, Phnom Penh',
   'Double-height glass facade luxury villa with cantilevered timber soffits and infinity pool.',
   JSON_OBJECT('width', 7.5, 'depth', 5.5, 'floors', 2, 'hasPool', true)),
  ('Family House', 'Family House', 'ផ្ទះគ្រួសារទាន់សម័យ', 85000.00, 240, 2, 3, 4, 'Sen Sok, Phnom Penh',
   'Spacious modern tropical family residence engineered for natural cross-ventilation.',
   JSON_OBJECT('width', 6.2, 'depth', 5.0, 'floors', 2, 'hasPool', false));