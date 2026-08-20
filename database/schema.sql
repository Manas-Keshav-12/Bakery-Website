-- Bake.A.Tude — MySQL Schema (Future Use)
-- This schema is prepared for future database integration.
-- The visual prototype uses data/*.js files instead.
-- When ready, create the database and run this script.

CREATE DATABASE IF NOT EXISTS bake_a_tude
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE bake_a_tude;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  short_name VARCHAR(100),
  tagline VARCHAR(300),
  description TEXT,
  image VARCHAR(500),
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(200) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  category_id INT NOT NULL,
  description TEXT,
  image VARCHAR(500),
  gallery JSON,
  flavours JSON,
  sizes JSON,
  servings VARCHAR(100),
  price DECIMAL(10, 2) NULL,
  availability VARCHAR(300),
  dietary JSON,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Bakery settings table (key-value for business info)
CREATE TABLE IF NOT EXISTS bakery_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT
);

-- Enquiries table (for future form submissions)
CREATE TABLE IF NOT EXISTS enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NULL,
  customer_name VARCHAR(200),
  customer_phone VARCHAR(20),
  message TEXT,
  event_date DATE,
  servings_requested VARCHAR(100),
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);
