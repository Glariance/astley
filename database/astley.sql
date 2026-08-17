-- =============================================================================
-- Astley Home Interiors — MySQL schema
-- Database: astley
-- IDs: INT AUTO_INCREMENT (1, 2, 3, ...)
-- Compatible with MySQL 8.0+ / MariaDB 10.5+
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `astley`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `astley`;

DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `leads`;
DROP TABLE IF EXISTS `cms_pages`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `customers`;
DROP TABLE IF EXISTS `user_roles`;
DROP TABLE IF EXISTS `profiles`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `settings`;
DROP TABLE IF EXISTS `blog_posts`;
DROP TABLE IF EXISTS `wishlist_items`;
DROP TABLE IF EXISTS `newsletter_subscribers`;

-- -----------------------------------------------------------------------------
-- users
-- -----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL,
  `password_hash` VARCHAR(255) NULL,
  `full_name` VARCHAR(255) NULL,
  `avatar_url` VARCHAR(500) NULL,
  `phone` VARCHAR(50) NULL,
  `email_confirmed` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- profiles
-- -----------------------------------------------------------------------------
CREATE TABLE `profiles` (
  `id` INT UNSIGNED NOT NULL,
  `email` VARCHAR(255) NULL,
  `full_name` VARCHAR(255) NULL,
  `avatar_url` VARCHAR(500) NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_profiles_user` FOREIGN KEY (`id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- user_roles
-- -----------------------------------------------------------------------------
CREATE TABLE `user_roles` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `role` ENUM(
    'super_admin',
    'content_manager',
    'product_manager',
    'order_manager',
    'customer_support',
    'marketing_manager'
  ) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_user_role` (`user_id`, `role`),
  CONSTRAINT `fk_user_roles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- categories
-- -----------------------------------------------------------------------------
CREATE TABLE `categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `slug` VARCHAR(160) NOT NULL,
  `description` TEXT NULL,
  `image_url` VARCHAR(500) NULL,
  `banner_url` VARCHAR(500) NULL,
  `parent_id` INT UNSIGNED NULL,
  `meta_title` VARCHAR(255) NULL,
  `meta_description` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_categories_slug` (`slug`),
  KEY `idx_categories_parent` (`parent_id`),
  KEY `idx_categories_active_sort` (`is_active`, `sort_order`),
  CONSTRAINT `fk_categories_parent` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- products
-- -----------------------------------------------------------------------------
CREATE TABLE `products` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `sku` VARCHAR(80) NULL,
  `category_id` INT UNSIGNED NULL,
  `brand` VARCHAR(120) NULL,
  `description` LONGTEXT NULL,
  `short_description` TEXT NULL,
  `specifications` JSON NULL,
  `dimensions` JSON NULL,
  `material` VARCHAR(120) NULL,
  `fabric` VARCHAR(120) NULL,
  `colors` JSON NULL,
  `sizes` JSON NULL,
  `care_instructions` TEXT NULL,
  `delivery` VARCHAR(120) NULL,
  `warranty` VARCHAR(120) NULL,
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `discount_price` DECIMAL(10,2) NULL,
  `cost_price` DECIMAL(10,2) NULL,
  `stock_quantity` INT NOT NULL DEFAULT 0,
  `images` JSON NULL,
  `videos` JSON NULL,
  `tags` JSON NULL,
  `badge` VARCHAR(80) NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_best_seller` TINYINT(1) NOT NULL DEFAULT 0,
  `is_new_arrival` TINYINT(1) NOT NULL DEFAULT 0,
  `is_trending` TINYINT(1) NOT NULL DEFAULT 0,
  `is_recommended` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `meta_title` VARCHAR(255) NULL,
  `meta_description` VARCHAR(500) NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_slug` (`slug`),
  UNIQUE KEY `uq_products_sku` (`sku`),
  KEY `idx_products_category` (`category_id`),
  KEY `idx_products_active` (`is_active`),
  KEY `idx_products_flags` (`is_featured`, `is_best_seller`, `is_new_arrival`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- customers
-- -----------------------------------------------------------------------------
CREATE TABLE `customers` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NULL,
  `email` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NULL,
  `phone` VARCHAR(50) NULL,
  `address` JSON NULL,
  `notes` TEXT NULL,
  `segment` VARCHAR(80) NULL,
  `total_orders` INT NOT NULL DEFAULT 0,
  `total_spent` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_customers_email` (`email`),
  KEY `idx_customers_user` (`user_id`),
  CONSTRAINT `fk_customers_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- orders
-- -----------------------------------------------------------------------------
CREATE TABLE `orders` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_number` VARCHAR(40) NOT NULL,
  `customer_id` INT UNSIGNED NULL,
  `customer_email` VARCHAR(255) NULL,
  `customer_name` VARCHAR(255) NULL,
  `billing_address` JSON NULL,
  `shipping_address` JSON NULL,
  `status` ENUM(
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
    'refunded'
  ) NOT NULL DEFAULT 'pending',
  `subtotal` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `shipping_fee` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `tax` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `total` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `payment_method` VARCHAR(80) NULL,
  `payment_status` VARCHAR(40) NULL DEFAULT 'pending',
  `notes` TEXT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_orders_number` (`order_number`),
  KEY `idx_orders_customer` (`customer_id`),
  KEY `idx_orders_status` (`status`),
  KEY `idx_orders_created` (`created_at`),
  CONSTRAINT `fk_orders_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- order_items
-- -----------------------------------------------------------------------------
CREATE TABLE `order_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_id` INT UNSIGNED NOT NULL,
  `product_id` INT UNSIGNED NULL,
  `product_name` VARCHAR(255) NOT NULL,
  `sku` VARCHAR(80) NULL,
  `unit_price` DECIMAL(12,2) NOT NULL,
  `quantity` INT NOT NULL,
  `variant` JSON NULL,
  `total` DECIMAL(12,2) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_order_items_order` (`order_id`),
  KEY `idx_order_items_product` (`product_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- leads
-- -----------------------------------------------------------------------------
CREATE TABLE `leads` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `type` VARCHAR(60) NOT NULL DEFAULT 'contact',
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(50) NULL,
  `message` TEXT NULL,
  `source` VARCHAR(120) NULL,
  `status` ENUM('new','contacted','qualified','won','lost') NOT NULL DEFAULT 'new',
  `assigned_to` INT UNSIGNED NULL,
  `notes` TEXT NULL,
  `meta` JSON NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_leads_status` (`status`),
  KEY `idx_leads_type` (`type`),
  KEY `idx_leads_assigned` (`assigned_to`),
  CONSTRAINT `fk_leads_assigned` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- cms_pages
-- -----------------------------------------------------------------------------
CREATE TABLE `cms_pages` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(160) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `content` JSON NULL,
  `meta_title` VARCHAR(255) NULL,
  `meta_description` VARCHAR(500) NULL,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cms_pages_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- blog_posts
-- -----------------------------------------------------------------------------
CREATE TABLE `blog_posts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(200) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `excerpt` TEXT NULL,
  `body` LONGTEXT NULL,
  `cover_image` VARCHAR(500) NULL,
  `author_name` VARCHAR(120) NULL,
  `is_published` TINYINT(1) NOT NULL DEFAULT 0,
  `published_at` DATETIME(3) NULL,
  `meta_title` VARCHAR(255) NULL,
  `meta_description` VARCHAR(500) NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_blog_posts_slug` (`slug`),
  KEY `idx_blog_published` (`is_published`, `published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- wishlist_items
-- -----------------------------------------------------------------------------
CREATE TABLE `wishlist_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `product_id` INT UNSIGNED NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_wishlist_user_product` (`user_id`, `product_id`),
  CONSTRAINT `fk_wishlist_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_wishlist_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- newsletter_subscribers
-- -----------------------------------------------------------------------------
CREATE TABLE `newsletter_subscribers` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_newsletter_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- settings
-- -----------------------------------------------------------------------------
CREATE TABLE `settings` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `setting_key` VARCHAR(120) NOT NULL,
  `setting_value` JSON NULL,
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_settings_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- SEED DATA
-- =============================================================================

INSERT INTO `categories` (`name`, `slug`, `description`, `image_url`, `sort_order`, `is_active`) VALUES
('Bespoke Sofa', 'bespoke-sofa', 'Made to your exact dimensions, fabric and form.', '/assets/hero-living.webp', 1, 1),
('Sofa', 'sofa', 'Signature silhouettes upholstered by hand.', '/assets/hero-living.webp', 2, 1),
('Beds', 'beds', 'Upholstered headboards & solid-wood frames.', '/assets/cat-bed.webp', 3, 1),
('Arm Chairs', 'arm-chairs', 'Sculptural seating for quiet corners.', '/assets/cat-chair.webp', 4, 1),
('Recliners', 'recliners', 'Engineered comfort, tailored finishes.', '/assets/cat-chair.webp', 5, 1),
('Dining Tables', 'dining-tables', 'Solid walnut, oak and ash, finished by hand.', '/assets/cat-dining.webp', 6, 1),
('Dining Sets', 'dining-sets', 'Curated table + chair compositions.', '/assets/cat-dining.webp', 7, 1),
('Dining Chairs', 'dining-chairs', 'Refined silhouettes, lasting comfort.', '/assets/cat-dining.webp', 8, 1),
('Mattress', 'mattress', 'Memory foam, orthopaedic, spring & hybrid.', '/assets/cat-bed.webp', 9, 1),
('Coffee Tables', 'coffee-tables', 'Quiet centrepieces in stone & timber.', '/assets/cat-dining.webp', 10, 1),
('Chest of Drawers', 'chest-of-drawers', 'Storage with architectural presence.', '/assets/cat-bed.webp', 11, 1),
('Dressing Tables', 'dressing-tables', 'Intimate luxury for the bedroom suite.', '/assets/cat-bed.webp', 12, 1);

INSERT INTO `products` (
  `name`, `slug`, `sku`, `category_id`, `brand`, `description`, `short_description`,
  `dimensions`, `material`, `fabric`, `colors`, `sizes`, `care_instructions`, `delivery`, `warranty`,
  `price`, `discount_price`, `stock_quantity`, `images`, `tags`, `badge`,
  `is_featured`, `is_best_seller`, `is_new_arrival`, `is_active`, `meta_title`, `meta_description`
) VALUES
(
  'Halcyon Curved Sofa', 'halcyon-curved-sofa', 'AST-SF-001',
  1, 'Astley',
  'A sweeping curved silhouette upholstered in ivory bouclé over a solid hardwood frame. Hand-finished, made to order in our London workshop.',
  'Sweeping curved bouclé sofa, made to order.',
  '{"widthCm":220,"depthCm":95,"heightCm":82,"seatHeightCm":45,"weightKg":78}',
  'Solid Hardwood', 'Bouclé',
  '["Cream","Beige","Grey","Custom"]',
  '["2 Seater","3 Seater","L Shape","Custom"]',
  'Vacuum upholstery weekly with a soft brush. Rotate cushions monthly. Professional clean every 12–18 months. Avoid direct sunlight to preserve bouclé texture.',
  '8–10 weeks', '10-year frame warranty',
  6450.00, NULL, 12,
  '["/assets/single-sofa.webp","/assets/hero-living.webp"]',
  '["sofa","bespoke","boucle"]', 'Bespoke',
  1, 1, 0, 1,
  'Halcyon Curved Sofa | Astley Home Interiors',
  'Bespoke curved bouclé sofa hand-crafted in London.'
),
(
  'Ellingham 3-Seater Sofa', 'ellingham-3-seater', 'AST-SF-002',
  2, 'Astley',
  'Tailored English roll-arm sofa with feather-wrapped cushions and turned beech legs.',
  'English roll-arm 3-seater in linen.',
  '{"widthCm":210,"depthCm":92,"heightCm":85,"seatHeightCm":44,"weightKg":65}',
  'Beech Wood', 'Linen',
  '["Cream","Beige","Brown"]',
  '["2 Seater","3 Seater"]',
  'Plump feather cushions daily. Spot-clean linen with a damp cloth. Frame: dust with a dry microfibre cloth. Annual professional upholstery clean recommended.',
  '6–8 weeks', '10-year frame warranty',
  3980.00, 3490.00, 8,
  '["/assets/hero-living.webp","/assets/cat-dining.webp"]',
  '["sofa","bestseller","linen"]', 'Best Seller',
  1, 1, 0, 1,
  'Ellingham 3-Seater Sofa | Astley',
  'English roll-arm linen sofa from our London atelier.'
),
(
  'Marlow Upholstered Bed', 'marlow-upholstered-bed', 'AST-BD-001',
  3, 'Astley',
  'A wingback silhouette upholstered in warm taupe linen, on a solid ash frame.',
  'Wingback linen bed on solid ash.',
  '{"widthCm":193,"depthCm":215,"heightCm":128,"weightKg":85}',
  'Ash Wood', 'Linen',
  '["Beige","Grey","Brown"]',
  '["Queen","King","Super King"]',
  'Dust headboard weekly. Wipe ash frame with a barely damp cloth. Use a mattress protector. Avoid harsh chemicals on linen upholstery.',
  '5–7 weeks', '10-year frame warranty',
  2890.00, NULL, 6,
  '["/assets/cat-bed.webp","/assets/cat-chair.webp"]',
  '["bed","linen","new"]', NULL,
  0, 0, 1, 1,
  'Marlow Upholstered Bed | Astley',
  'Wingback upholstered bed in taupe linen.'
),
(
  'Ashbury Walnut Dining Table', 'ashbury-walnut-dining-table', 'AST-DT-001',
  6, 'Astley',
  'Solid American walnut top on a tapered pedestal base, finished with a natural oil.',
  'Solid walnut pedestal dining table.',
  '{"widthCm":200,"depthCm":100,"heightCm":76,"weightKg":62}',
  'Solid Walnut', NULL,
  '["Walnut","Oak"]',
  '["6 Seater","8 Seater","10 Seater","Custom"]',
  'Wipe spills immediately. Use coasters and placemats. Re-oil walnut annually with our care kit. Avoid heat above 40°C and direct sunlight.',
  '7–9 weeks', '10-year structural warranty',
  4250.00, NULL, 5,
  '["/assets/cat-dining.webp","/assets/cat-chair.webp"]',
  '["dining","walnut","new"]', 'New',
  1, 1, 1, 1,
  'Ashbury Walnut Dining Table | Astley',
  'Solid American walnut dining table, made in London.'
),
(
  'Rivoli Leather Armchair', 'rivoli-leather-armchair', 'AST-AC-001',
  4, 'Astley',
  'A curved tub chair in full-grain caramel leather, hand-stitched and aged to a soft patina.',
  'Full-grain caramel leather tub chair.',
  '{"widthCm":78,"depthCm":82,"heightCm":76,"seatHeightCm":42,"weightKg":18}',
  'Solid Hardwood', 'Leather',
  '["Brown","Black","Cream"]',
  '["1 Seater"]',
  'Condition leather every 6 months with a pH-neutral balm. Blot spills immediately. Keep away from radiators; leather will develop a natural patina over time.',
  '4–6 weeks', '5-year warranty',
  1980.00, NULL, 10,
  '["/assets/cat-chair.webp","/assets/cat-bed.webp"]',
  '["armchair","leather"]', NULL,
  1, 1, 0, 1,
  'Rivoli Leather Armchair | Astley',
  'Hand-stitched full-grain leather armchair.'
),
(
  'Halcyon Walnut Coffee Table', 'halcyon-coffee-table', 'AST-CT-001',
  10, 'Astley',
  'Sculptural walnut block with a hand-rubbed oil finish.',
  'Sculptural solid walnut coffee table.',
  '{"widthCm":120,"depthCm":60,"heightCm":40,"weightKg":28}',
  'Solid Walnut', NULL,
  '["Walnut"]',
  '["Standard","Large"]',
  'Dust with a soft dry cloth. Use felt pads under decorative objects. Re-apply natural oil finish once a year to maintain the walnut grain.',
  '5–7 weeks', '10-year warranty',
  1490.00, NULL, 15,
  '["/assets/cat-dining.webp","/assets/cat-chair.webp"]',
  '["coffee-table","walnut"]', NULL,
  0, 0, 0, 1,
  'Halcyon Walnut Coffee Table | Astley',
  'Solid walnut coffee table with oil finish.'
),
(
  'Savile Dining Chair', 'savile-dining-chair', 'AST-DC-001',
  8, 'Astley',
  'Sculpted oak frame with linen upholstered seat. Sold in pairs.',
  'Oak dining chair with linen seat.',
  '{"widthCm":48,"depthCm":54,"heightCm":88,"seatHeightCm":48,"weightKg":6}',
  'Oak', 'Linen',
  '["Cream","Beige","Grey"]',
  NULL,
  'Vacuum seat upholstery monthly. Wipe oak frame with a damp cloth and dry immediately. Sold in pairs — order two for dining sets.',
  '4–6 weeks', '5-year warranty',
  590.00, NULL, 24,
  '["/assets/cat-dining.webp","/assets/cat-bed.webp"]',
  '["dining-chair","oak","new"]', NULL,
  0, 0, 1, 1,
  'Savile Dining Chair | Astley',
  'Sculpted oak dining chair with linen seat.'
),
(
  'Serenity Memory Foam Mattress', 'serenity-memory-mattress', 'AST-MT-001',
  9, 'Astley',
  'Pressure-relieving memory foam with a cool-touch knit cover.',
  'Cool-touch memory foam mattress.',
  '{"widthCm":150,"depthCm":200,"heightCm":28,"weightKg":32}',
  'Memory Foam', NULL,
  '["White"]',
  '["Single","Queen","King","Super King"]',
  'Rotate mattress head-to-foot every 3 months. Use a breathable mattress protector. Spot-clean cover only — do not remove or machine wash.',
  '1–2 weeks', '10-year warranty',
  1290.00, NULL, 20,
  '["/assets/cat-bed.webp","/assets/hero-bedroom.webp"]',
  '["mattress","memory-foam"]', NULL,
  0, 0, 0, 1,
  'Serenity Memory Foam Mattress | Astley',
  'Pressure-relieving memory foam mattress.'
);

INSERT INTO `cms_pages` (`slug`, `title`, `content`, `is_published`) VALUES
('home', 'Home', '{"hero_headline":"Bespoke Luxury Furniture","hero_subtext":"Crafted in our London atelier"}', 1),
('about', 'About', '{"story":"Astley Home Interiors crafts bespoke furniture from our London atelier."}', 1),
('services', 'Services', '{"services":[]}', 1),
('contact', 'Contact', '{"email":"hello@astleyhome.com","phone":"+44 20 7946 0123"}', 1);

INSERT INTO `settings` (`setting_key`, `setting_value`) VALUES
('site', '{"name":"Astley Home Interiors","email":"hello@astleyhome.com","phone":"+44 20 7946 0123","address":"12 Mayfair Mews, London W1K 5AB, United Kingdom","currency":"GBP"}'),
('shipping', '{"free_over":1500,"uk_white_glove":true}');

INSERT INTO `users` (`email`, `password_hash`, `full_name`, `email_confirmed`, `is_active`) VALUES
('admin@astleyhome.com',
 '$2b$10$ba.DtJvdkGahD20cPIMGN.m/quTSEraDjgT21Zlb7h/hXmF3I4atC',
 'Astley Super Admin', 1, 1);

INSERT INTO `profiles` (`id`, `email`, `full_name`) VALUES
(1, 'admin@astleyhome.com', 'Astley Super Admin');

INSERT INTO `user_roles` (`user_id`, `role`) VALUES
(1, 'super_admin');

SELECT 'Astley database ready with auto-increment IDs' AS message;
SELECT id, name FROM categories ORDER BY id;
SELECT id, name, sku FROM products ORDER BY id;
SELECT id, email FROM users;
SELECT id, setting_key FROM settings;
