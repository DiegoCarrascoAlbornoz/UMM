-- ============================================================
-- database.sql — Estructura y datos iniciales de Mario World
-- Importar desde phpMyAdmin: crea la BD y todas las tablas.
-- ============================================================

DROP DATABASE IF EXISTS mario_world;
CREATE DATABASE mario_world CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mario_world;

-- ---------- Tabla de usuarios (para login) ----------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuarios de prueba (texto plano para el ejercicio academico)
INSERT INTO users (username, password) VALUES
  ('admin', 'admin123'),
  ('mario', 'peach2026');

-- ---------- Tabla principal: juegos ----------
CREATE TABLE games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  platform VARCHAR(50) NOT NULL,
  year INT NOT NULL,
  genre VARCHAR(80),
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de ejemplo
INSERT INTO games (title, platform, year, genre, description, image_url) VALUES
  ('Super Mario Bros.', 'NES', 1985, 'Plataformas',
   'El clasico que lo inicio todo. Rescata a la Princesa Peach del malvado Bowser.',
   'https://upload.wikimedia.org/wikipedia/en/0/03/Super_Mario_Bros._box.png'),
  ('Super Mario World', 'SNES', 1990, 'Plataformas',
   'Mario y Yoshi exploran el Dinosaur Land en una de las aventuras mas queridas.',
   'https://upload.wikimedia.org/wikipedia/en/3/32/Super_Mario_World_Coverart.png'),
  ('Super Mario 64', 'Nintendo 64', 1996, 'Plataformas 3D',
   'La primera aventura 3D de Mario. Revoluciono los videojuegos.',
   'https://upload.wikimedia.org/wikipedia/en/6/6a/Super_Mario_64_box_cover.jpg'),
  ('Mario Kart 8 Deluxe', 'Switch', 2017, 'Carreras',
   'La experiencia de karts definitiva con 48 pistas y todos los personajes.',
   'https://upload.wikimedia.org/wikipedia/en/e/e7/Mario_Kart_8_Deluxe.jpg'),
  ('Super Mario Odyssey', 'Switch', 2017, 'Plataformas 3D',
   'Mario viaja por reinos junto a Cappy en una aventura espectacular.',
   'https://upload.wikimedia.org/wikipedia/en/8/8d/Super_Mario_Odyssey_cover.jpg'),
  ('Super Mario Bros. Wonder', 'Switch', 2023, 'Plataformas',
   'La nueva aventura 2D con efectos Wonder que transforman cada nivel.',
   'https://upload.wikimedia.org/wikipedia/en/9/9b/Super_Mario_Bros._Wonder_cover_art.jpg');
