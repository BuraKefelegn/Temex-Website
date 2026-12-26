-- ============================================================================
-- TSEMEX BUSINESS GROUP — MariaDB / MySQL Database Schema & Seed File
-- Compatible with XAMPP (phpMyAdmin / MariaDB 10.4+) and MySQL 8.0+
-- Character Set: utf8mb4 / utf8mb4_unicode_ci (Full English + አማርኛ Support)
--
-- How to import in XAMPP:
--   1. Open XAMPP Control Panel and start Apache & MySQL.
--   2. Visit http://localhost/phpmyadmin
--   3. Click the "Import" tab at the top.
--   4. Choose this file (tsemex_business_group.sql) and click "Import" / "Go".
--      (This script automatically creates and selects `tsemex_business_group`.)
-- ============================================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;
SET time_zone = "+00:00";
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `tsemex_business_group`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `tsemex_business_group`;

-- ----------------------------------------------------------------------------
-- 1. SITE SETTINGS (Branding, Logo, Top Contact Bar, Social Links)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `site_settings`;
CREATE TABLE `site_settings` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `setting_key` VARCHAR(100) NOT NULL,
  `value_en` TEXT DEFAULT NULL,
  `value_am` TEXT DEFAULT NULL,
  `group_name` VARCHAR(60) NOT NULL DEFAULT 'general',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_site_settings_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. ADMIN USERS (RBAC for Future Dashboard)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('super_admin', 'editor', 'hr_manager') NOT NULL DEFAULT 'editor',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. MEDIA LIBRARY (Uploads, Official Logos, Portraits, Certificates)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `media_library`;
CREATE TABLE `media_library` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `file_name` VARCHAR(255) NOT NULL,
  `file_path` VARCHAR(500) NOT NULL,
  `mime_type` VARCHAR(100) NOT NULL DEFAULT 'image/jpeg',
  `category` ENUM('logo', 'hero', 'company', 'project', 'team', 'testimonial', 'client', 'partner', 'news', 'document') NOT NULL DEFAULT 'company',
  `alt_text_en` VARCHAR(255) DEFAULT NULL,
  `alt_text_am` VARCHAR(255) DEFAULT NULL,
  `file_size_bytes` INT UNSIGNED DEFAULT NULL,
  `uploaded_by` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_media_category` (`category`),
  CONSTRAINT `fk_media_uploaded_by` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. COMPANIES & BUSINESS UNITS
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `companies`;
CREATE TABLE `companies` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(120) NOT NULL,
  `subdomain_target` VARCHAR(190) DEFAULT NULL,
  `tier` ENUM('direct', 'unit') NOT NULL DEFAULT 'direct',
  `parent_id` INT UNSIGNED DEFAULT NULL,
  `name_en` VARCHAR(200) NOT NULL,
  `name_am` VARCHAR(200) NOT NULL,
  `short_name_en` VARCHAR(150) NOT NULL,
  `short_name_am` VARCHAR(150) NOT NULL,
  `relationship_label_en` VARCHAR(180) NOT NULL,
  `relationship_label_am` VARCHAR(180) NOT NULL,
  `badge_code` VARCHAR(16) NOT NULL,
  `accent_color` VARCHAR(20) NOT NULL DEFAULT '#00529C',
  `sector_en` VARCHAR(255) NOT NULL,
  `sector_am` VARCHAR(255) NOT NULL,
  `summary_en` TEXT NOT NULL,
  `summary_am` TEXT NOT NULL,
  `overview_en` LONGTEXT DEFAULT NULL,
  `overview_am` LONGTEXT DEFAULT NULL,
  `logo_url` VARCHAR(500) DEFAULT NULL,
  `cover_image` VARCHAR(500) DEFAULT NULL,
  `hero_image` VARCHAR(500) DEFAULT NULL,
  `contact_desk_en` VARCHAR(255) DEFAULT NULL,
  `contact_desk_am` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(190) DEFAULT 'info@tsemex.com',
  `phone` VARCHAR(80) DEFAULT '+251 11 557 5005',
  `location_note_en` TEXT DEFAULT NULL,
  `location_note_am` TEXT DEFAULT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_companies_slug` (`slug`),
  KEY `idx_companies_tier_order` (`tier`, `sort_order`),
  KEY `idx_companies_parent` (`parent_id`),
  CONSTRAINT `fk_companies_parent` FOREIGN KEY (`parent_id`) REFERENCES `companies` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. COMPANY ACTIVITIES
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `company_activities`;
CREATE TABLE `company_activities` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `company_id` INT UNSIGNED NOT NULL,
  `activity_en` TEXT NOT NULL,
  `activity_am` TEXT NOT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_company_activities_company` (`company_id`),
  CONSTRAINT `fk_company_activities_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. COMPANY SERVICES
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `company_services`;
CREATE TABLE `company_services` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `company_id` INT UNSIGNED NOT NULL,
  `title_en` VARCHAR(200) NOT NULL,
  `title_am` VARCHAR(200) NOT NULL,
  `description_en` TEXT NOT NULL,
  `description_am` TEXT NOT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_company_services_company` (`company_id`),
  CONSTRAINT `fk_company_services_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. HOMEPAGE HERO SLIDES (Ordered 6-Entity Showcase)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `hero_slides`;
CREATE TABLE `hero_slides` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `company_id` INT UNSIGNED NOT NULL,
  `eyebrow_en` VARCHAR(180) NOT NULL,
  `eyebrow_am` VARCHAR(180) NOT NULL,
  `headline_en` VARCHAR(220) NOT NULL,
  `headline_am` VARCHAR(220) NOT NULL,
  `description_en` TEXT NOT NULL,
  `description_am` TEXT NOT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `cta_label_en` VARCHAR(80) NOT NULL DEFAULT 'Discover More',
  `cta_label_am` VARCHAR(80) NOT NULL DEFAULT 'ተጨማሪ ይመልከቱ',
  `cta_url` VARCHAR(300) NOT NULL,
  `open_in_new_tab` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_hero_slides_order` (`is_active`, `sort_order`),
  CONSTRAINT `fk_hero_slides_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. PROJECTS & GALLERIES
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `projects`;
CREATE TABLE `projects` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(140) NOT NULL,
  `company_id` INT UNSIGNED NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `title_am` VARCHAR(255) NOT NULL,
  `status` ENUM('completed', 'ongoing') NOT NULL DEFAULT 'completed',
  `category_en` VARCHAR(150) NOT NULL,
  `category_am` VARCHAR(150) NOT NULL,
  `location_en` VARCHAR(200) NOT NULL,
  `location_am` VARCHAR(200) NOT NULL,
  `timeframe_label_en` VARCHAR(150) DEFAULT NULL,
  `timeframe_label_am` VARCHAR(150) DEFAULT NULL,
  `summary_en` TEXT NOT NULL,
  `summary_am` TEXT NOT NULL,
  `description_en` LONGTEXT DEFAULT NULL,
  `description_am` LONGTEXT DEFAULT NULL,
  `cover_image` VARCHAR(500) DEFAULT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_projects_slug` (`slug`),
  KEY `idx_projects_status` (`status`, `is_published`),
  KEY `idx_projects_company` (`company_id`),
  CONSTRAINT `fk_projects_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `project_highlights`;
CREATE TABLE `project_highlights` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` INT UNSIGNED NOT NULL,
  `highlight_en` TEXT NOT NULL,
  `highlight_am` TEXT NOT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_project_highlights_project` (`project_id`),
  CONSTRAINT `fk_project_highlights_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `project_gallery`;
CREATE TABLE `project_gallery` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` INT UNSIGNED NOT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `caption_en` VARCHAR(255) DEFAULT NULL,
  `caption_am` VARCHAR(255) DEFAULT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_project_gallery_project` (`project_id`),
  CONSTRAINT `fk_project_gallery_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 9. TEAM MEMBERS
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `team_members`;
CREATE TABLE `team_members` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(40) NOT NULL,
  `name_en` VARCHAR(180) NOT NULL,
  `name_am` VARCHAR(180) NOT NULL,
  `role_title_en` VARCHAR(180) NOT NULL,
  `role_title_am` VARCHAR(180) NOT NULL,
  `entity_name_en` VARCHAR(200) NOT NULL,
  `entity_name_am` VARCHAR(200) NOT NULL,
  `monogram` VARCHAR(10) NOT NULL,
  `photo_url` VARCHAR(500) DEFAULT NULL,
  `bio_en` TEXT NOT NULL,
  `bio_am` TEXT NOT NULL,
  `linkedin_url` VARCHAR(300) DEFAULT NULL,
  `email` VARCHAR(190) DEFAULT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_team_code` (`code`),
  KEY `idx_team_order` (`is_published`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 10. TESTIMONIALS (Image Lightbox Certificates & Text Entries)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE `testimonials` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(40) NOT NULL,
  `entry_type` ENUM('image', 'text') NOT NULL DEFAULT 'image',
  `image_url` VARCHAR(500) DEFAULT NULL,
  `image_label_en` VARCHAR(255) DEFAULT NULL,
  `image_label_am` VARCHAR(255) DEFAULT NULL,
  `quote_en` TEXT DEFAULT NULL,
  `quote_am` TEXT DEFAULT NULL,
  `person_name_en` VARCHAR(180) DEFAULT NULL,
  `person_name_am` VARCHAR(180) DEFAULT NULL,
  `designation_en` VARCHAR(180) DEFAULT NULL,
  `designation_am` VARCHAR(180) DEFAULT NULL,
  `organization_en` VARCHAR(180) DEFAULT NULL,
  `organization_am` VARCHAR(180) DEFAULT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_testimonials_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 11. OUR CLIENTS (Separate Table & Slider)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `clients`;
CREATE TABLE `clients` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(40) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `sector` VARCHAR(120) NOT NULL,
  `short_code` VARCHAR(20) NOT NULL,
  `logo_url` VARCHAR(500) DEFAULT NULL,
  `website_url` VARCHAR(300) DEFAULT NULL,
  `description_en` TEXT NOT NULL,
  `description_am` TEXT NOT NULL,
  `verified_from_source` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clients_code` (`code`),
  KEY `idx_clients_order` (`is_published`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 12. OUR PARTNERS (Separate Table & Slider)
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `partners`;
CREATE TABLE `partners` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code` VARCHAR(40) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `sector` VARCHAR(120) NOT NULL,
  `short_code` VARCHAR(20) NOT NULL,
  `logo_url` VARCHAR(500) DEFAULT NULL,
  `website_url` VARCHAR(300) DEFAULT NULL,
  `description_en` TEXT NOT NULL,
  `description_am` TEXT NOT NULL,
  `verified_from_source` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_partners_code` (`code`),
  KEY `idx_partners_order` (`is_published`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 13. NEWS & ARTICLES
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `news_articles`;
CREATE TABLE `news_articles` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(160) NOT NULL,
  `category` ENUM('Corporate', 'Construction', 'Water & MEP', 'Real Estate', 'Trading') NOT NULL DEFAULT 'Corporate',
  `title_en` VARCHAR(255) NOT NULL,
  `title_am` VARCHAR(255) NOT NULL,
  `date_label_en` VARCHAR(120) NOT NULL,
  `date_label_am` VARCHAR(120) NOT NULL,
  `read_time` VARCHAR(40) NOT NULL DEFAULT '3 min',
  `excerpt_en` TEXT NOT NULL,
  `excerpt_am` TEXT NOT NULL,
  `cover_image` VARCHAR(500) DEFAULT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `published_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_news_slug` (`slug`),
  KEY `idx_news_published` (`is_published`, `published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `news_paragraphs`;
CREATE TABLE `news_paragraphs` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `article_id` INT UNSIGNED NOT NULL,
  `paragraph_en` TEXT NOT NULL,
  `paragraph_am` TEXT NOT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_news_paragraphs_article` (`article_id`),
  CONSTRAINT `fk_news_paragraphs_article` FOREIGN KEY (`article_id`) REFERENCES `news_articles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 14. CAREERS, VACANCY DETAILS & APPLICATIONS
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `career_vacancies`;
CREATE TABLE `career_vacancies` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(160) NOT NULL,
  `company_id` INT UNSIGNED NOT NULL,
  `title_en` VARCHAR(220) NOT NULL,
  `title_am` VARCHAR(220) NOT NULL,
  `department_en` VARCHAR(150) NOT NULL,
  `department_am` VARCHAR(150) NOT NULL,
  `employment_type_en` VARCHAR(80) NOT NULL DEFAULT 'Full-Time',
  `employment_type_am` VARCHAR(80) NOT NULL DEFAULT 'ሙሉ ጊዜ',
  `location_en` VARCHAR(180) NOT NULL,
  `location_am` VARCHAR(180) NOT NULL,
  `summary_en` TEXT NOT NULL,
  `summary_am` TEXT NOT NULL,
  `deadline_date` DATE DEFAULT NULL,
  `is_open` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_vacancies_slug` (`slug`),
  KEY `idx_vacancies_open` (`is_open`, `company_id`),
  CONSTRAINT `fk_vacancies_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `career_vacancy_items`;
CREATE TABLE `career_vacancy_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `vacancy_id` INT UNSIGNED NOT NULL,
  `item_type` ENUM('responsibility', 'qualification') NOT NULL,
  `text_en` TEXT NOT NULL,
  `text_am` TEXT NOT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_vacancy_items_vacancy` (`vacancy_id`),
  CONSTRAINT `fk_vacancy_items_vacancy` FOREIGN KEY (`vacancy_id`) REFERENCES `career_vacancies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `job_applications`;
CREATE TABLE `job_applications` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `vacancy_id` INT UNSIGNED DEFAULT NULL,
  `full_name` VARCHAR(180) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(60) NOT NULL,
  `position_applied` VARCHAR(220) NOT NULL,
  `cover_letter` TEXT DEFAULT NULL,
  `cv_file_path` VARCHAR(500) DEFAULT NULL,
  `status` ENUM('new', 'reviewing', 'shortlisted', 'rejected', 'hired') NOT NULL DEFAULT 'new',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_applications_status` (`status`, `created_at`),
  CONSTRAINT `fk_applications_vacancy` FOREIGN KEY (`vacancy_id`) REFERENCES `career_vacancies` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 15. CONTACT INQUIRIES
-- ----------------------------------------------------------------------------
DROP TABLE IF EXISTS `contact_messages`;
CREATE TABLE `contact_messages` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(180) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(60) DEFAULT NULL,
  `company_target` VARCHAR(150) DEFAULT 'Tsemex Business Group',
  `subject` VARCHAR(255) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contact_unread` (`is_read`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED DATA (Verified from tsemex.com & Current Frontend Content)
-- ============================================================================

INSERT INTO `site_settings` (`setting_key`, `value_en`, `value_am`, `group_name`) VALUES
('site_name', 'Tsemex Business Group', 'ጸሜክስ ቢዝነስ ግሩፕ', 'brand'),
('official_logo_url', '/assets/aistudio/tsemex-logo_1c676d4c.png', '/assets/aistudio/tsemex-logo_1c676d4c.png', 'brand'),
('brand_primary_blue', '#00529C', '#00529C', 'brand'),
('brand_logo_red', '#ED1C24', '#ED1C24', 'brand'),
('brand_sky_blue', '#00AEEF', '#00AEEF', 'brand'),
('brand_yellow', '#F8EF22', '#F8EF22', 'brand'),
('official_website', 'https://www.tsemex.com', 'https://www.tsemex.com', 'contact'),
('address_short', 'A.I.A Business Center, 3rd Fl., Lideta, Addis Ababa', 'ኤ.አይ.ኤ ቢዝነስ ሴንተር፣ 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ', 'contact'),
('address_full', 'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia', 'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ', 'contact'),
('phone_primary', '+251 11 557 5005', '+251 11 557 5005', 'contact'),
('phone_secondary', '+251 11 557 5152', '+251 11 557 5152', 'contact'),
('phone_mobile', '+251 963 777 777', '+251 963 777 777', 'contact'),
('email', 'info@tsemex.com', 'info@tsemex.com', 'contact'),
('business_hours', 'Monday – Friday, Business Hours (EAT)', 'ሰኞ – አርብ፣ የስራ ሰዓት', 'contact'),
('social_linkedin', '', '', 'social');

-- Placeholder Super Admin row (replace password_hash using bcrypt / PHP password_hash before going live!)
INSERT INTO `users` (`full_name`, `email`, `password_hash`, `role`, `is_active`) VALUES
('System Administrator', 'admin@tsemex.com', '$2y$10$REPLACE_WITH_REAL_BCRYPT_HASH_BEFORE_PRODUCTION_USE', 'super_admin', 1);

-- 6 Companies & Business Units (Exact Required Order: 1 Global, 2 Raycon, 3 Rezu, 4 Real Estate, 5 ElectroMechanical, 6 Trading House)
INSERT INTO `companies` (
  `id`, `slug`, `subdomain_target`, `tier`, `parent_id`,
  `name_en`, `name_am`, `short_name_en`, `short_name_am`,
  `relationship_label_en`, `relationship_label_am`,
  `badge_code`, `accent_color`, `sector_en`, `sector_am`,
  `summary_en`, `summary_am`, `overview_en`, `overview_am`,
  `cover_image`, `hero_image`, `contact_desk_en`, `contact_desk_am`,
  `email`, `phone`, `location_note_en`, `location_note_am`, `sort_order`, `is_published`
) VALUES
(
  1, 'tsemex-global-enterprise', 'global.tsemex.com', 'direct', NULL,
  'Tsemex Global Enterprise Plc', 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ',
  'Tsemex Global Enterprise', 'ጸሜክስ ግሎባል ኢንተርፕራይዝ',
  'A Tsemex Business Group Company', 'የጸሜክስ ቢዝነስ ግሩፕ ኩባንያ',
  'TGE', '#00529C',
  'ElectroMechanical, Water Works, Real Estate & Trade', 'ኤሌክትሮሜካኒካል፣ የውሃ ስራዎች፣ ሪል እስቴት እና ንግድ',
  'Flagship company established in 2001 uniting Grade-1 electromechanical & water works, luxury real estate & hospitality, and international import-export trading.',
  'በ2001 የተመሰረተው ዋና ኩባንያ የደረጃ 1 ኤሌክትሮሜካኒካል እና የውሃ ስራዎችን፣ ሪል እስቴትና ሆስፒታሊቲን እንዲሁም የአስመጪ-ላኪ ንግድን ያቀናጃል።',
  'Initially founded in 2001 as an importer and distributor, Tsemex Global Enterprise Plc has grown into a major multi-industry Ethiopian business corporation delivering vital infrastructure, trade, real estate, and hospitality developments.\n\nIt directly oversees three core specialized business units: Tsemex Real Estate, Tsemex Grade-I ElectroMechanical, and Tsemex Trading House — managed through unified ethics, engineering rigor, and customer focus.',
  'በ2001 እንደ አስመጪ እና አከፋፋይ የተመሰረተው ጸሜክስ ግሎባል ኢንተርፕራይዝ፣ ወሳኝ የመሰረተ-ልማት፣ የንግድ፣ የሪል እስቴት እና የሆስፒታሊቲ ልማቶችን የሚያቀርብ ታላቅ ዘርፈ-ብዙ ኮርፖሬሽን ሆኖ አድጓል።\n\nሶስት ልዩ የስራ ክፍሎችን በቀጥታ ያስተዳድራል፦ ጸሜክስ ሪል እስቴት፣ ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል እና ጸሜክስ ትሬዲንግ ሀውስ።',
  '/images/company_global_enterprise_1798289256527.jpg', '/images/hero_global_enterprise_v2_1798300117896.jpg',
  'Tsemex Global Enterprise Plc — Head Office', 'ጸሜክስ ግሎባል ኢንተርፕራይዝ — ዋና ቢሮ',
  'info@tsemex.com', '+251 11 557 5005',
  'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
  'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  1, 1
),
(
  2, 'raycon-construction', 'rayconconstruction.tsemex.com', 'direct', NULL,
  'Raycon Construction', 'ሬይኮን ኮንስትራክሽን',
  'Raycon Construction', 'ሬይኮን ኮንስትራክሽን',
  'A Tsemex Business Group Company', 'የጸሜክስ ቢዝነስ ግሩፕ ኩባንያ',
  'RCN', '#ED1C24',
  'Grade-1 Building (BC-1) & Water Works (WWC-1) Contractor', 'የደረጃ 1 የህንጻ (BC-1) እና የውሃ ስራዎች (WWC-1) ተቋራጭ',
  'Grade-1 contractor specializing in luxury apartments, hotels, water reservoir foundations, civil infrastructure, and heavy machinery rental.',
  'በዘመናዊ አፓርታማዎች፣ ሆቴሎች፣ የውሃ ማጠራቀሚያ መሰረቶች፣ ሲቪል መሰረተ-ልማቶች እና የከባድ ማሽነሪ ኪራይ ላይ የተሰማራ የደረጃ 1 ተቋራጭ።',
  'Raycon Construction (Raycon Construction & Machinery Rental) holds Grade-1 Building Contractor (BC-1) and Grade-1 Water Works Contractor (WWC-1) licenses in Ethiopia.\n\nWorking on independent mandates as well as joint ventures — including the Gereb Segen Water Supply Project and industrial park pre-treatment works — Raycon pairs structural engineering discipline with modern equipment capacity.',
  'ሬይኮን ኮንስትራክሽን (ሬይኮን ኮንስትራክሽን እና ማሽነሪ ኪራይ) በኢትዮጵያ የደረጃ 1 የህንጻ (BC-1) እና የውሃ ስራዎች (WWC-1) ፈቃድ ያለው ተቋራጭ ነው።\n\nበገረብ ሰገን የውሃ አቅርቦት ፕሮጀክት እና በኢንዱስትሪ ፓርክ ቅድመ-ማጣሪያ ስራዎች ላይ ጨምሮ በራሱና በሽርክና ከፍተኛ ግንባታዎችን ያከናውናል።',
  '/images/company_raycon_construction_1798289258032.jpg', '/images/hero_raycon_construction_1798300102863.jpg',
  'Raycon Construction — Projects & Tendering', 'ሬይኮን ኮንስትራክሽን — ፕሮጀክቶች እና ጨረታ',
  'info@tsemex.com', '+251 11 557 5005',
  'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
  'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  2, 1
),
(
  3, 'rezu-investment-group', 'rezu.tsemex.com', 'direct', NULL,
  'Rezu Investment Group', 'ረዙ ኢንቨስትመንት ግሩፕ',
  'Rezu Investment Group', 'ረዙ ኢንቨስትመንት ግሩፕ',
  'A Tsemex Business Group Company', 'የጸሜክስ ቢዝነስ ግሩፕ ኩባንያ',
  'RIG', '#00AEEF',
  'Strategic Investment & Capital Stewardship', 'ስትራቴጂካዊ ኢንቨስትመንት እና ካፒታል አስተዳደር',
  'Investment arm of Tsemex Business Group dedicated to disciplined capital allocation, real-asset evaluation, and long-term partnership structuring.',
  'የጸሜክስ ቢዝነስ ግሩፕ የኢንቨስትመንት ክንፍ ሆኖ በጥናት ላይ የተመሰረተ ካፒታል ማሰማራት እና ዘላቂ አጋርነትን ይመራል።',
  'Rezu Investment Group serves as the dedicated investment pillar within Tsemex Business Group, structured to evaluate and steward scalable commercial opportunities across Ethiopia''s essential growth sectors.\n\nOfficial portfolio disclosures, investment criteria, and dedicated subdomain content (rezu.tsemex.com) can be expanded directly through the Admin Dashboard without editing code.',
  'ረዙ ኢንቨስትመንት ግሩፕ በኢትዮጵያ ውስጥ ባሉ ቁልፍ የእድገት ዘርፎች ዘላቂ የንግድ እድሎችን ለመገምገምና ለመምራት የተቋቋመ የቡድኑ የኢንቨስትመንት ክንፍ ነው።\n\nይፋዊ የኢንቨስትመንት ፖርትፎሊዮ መረጃዎች እና የንዑስ ጎራ ይዘቶች (rezu.tsemex.com) በአስተዳደር ዳሽቦርድ በቀላሉ ይታደሳሉ።',
  '/images/company_rezu_investment_1798289257359.jpg', '/images/hero_rezu_investment_1798300103348.jpg',
  'Rezu Investment Group — Investment Relations', 'ረዙ ኢንቨስትመንት ግሩፕ — የኢንቨስትመንት ግንኙነት',
  'info@tsemex.com', '+251 11 557 5005',
  'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
  'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  3, 1
),
(
  4, 'tsemex-real-estate', NULL, 'unit', 1,
  'Tsemex Real Estate', 'ጸሜክስ ሪል እስቴት',
  'Tsemex Real Estate', 'ጸሜክስ ሪል እስቴት',
  'Part of Tsemex Global Enterprise Plc', 'የጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ አካል',
  'TRE', '#00529C',
  'Luxury Apartments, Smart Homes & Hospitality', 'የቅንጦት አፓርታማዎች፣ ስማርት ቤቶች እና ሆስፒታሊቲ',
  'Property and hospitality arm developing Tsemex Suites in Sarbet and Bisrate Gebriel, smart homes, and luxury hotel developments such as MGallery by Sofitel.',
  'በሳርቤትና ብስራተ ገብርኤል ጸሜክስ ስዊትስ፣ ስማርት ቤቶች እና እንደ ኤምጋለሪ ባይ ሶፊቴል ያሉ የቅንጦት ሆቴሎችን ያለማል።',
  'Operating under Tsemex Global Enterprise Plc (Tsemex Developers / Tsemex Hotels & Business), the division builds upscale urban living and hospitality landmarks across prime Addis Ababa neighborhoods.\n\nFlagship developments include Tsemex Suites Sar-Bet (furnished 3–4 bedroom diplomatic residences), Tsemex Suite 1 & 2 in Bisrate Gebriel, and a 221-room 5-star hotel agreement with Accor Hotels (MGallery by Sofitel).',
  'በጸሜክስ ግሎባል ኢንተርፕራይዝ ስር የሚሰራው ይህ ክፍል በአዲስ አበባ ተመራጭ ሰፈሮች ውስጥ ዘመናዊ የመኖሪያ እና የሆስፒታሊቲ ፕሮጀክቶችን ይገነባል።\n\nዋና ዋና ፕሮጀክቶቹ ጸሜክስ ስዊትስ ሳርቤት፣ በብስራተ ገብርኤል ጸሜክስ ስዊት 1 እና 2 እንዲሁም ከአኮር ሆቴልስ ጋር የተፈረመውን ባለ 221 ክፍል ኤምጋለሪ ባይ ሶፊቴል ያካትታሉ።',
  '/images/about_corporate_architecture_1798289257224.jpg', '/images/hero_real_estate_v2_1798300117143.jpg',
  'Tsemex Real Estate — Sales & Hospitality Desk', 'ጸሜክስ ሪል እስቴት — ሽያጭ እና ሆስፒታሊቲ',
  'info@tsemex.com', '+251 11 557 5005',
  'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
  'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  4, 1
),
(
  5, 'tsemex-electromechanical', NULL, 'unit', 1,
  'Tsemex Grade-I ElectroMechanical', 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል',
  'Grade-I ElectroMechanical', 'ደረጃ 1 ኤሌክትሮሜካኒካል',
  'Part of Tsemex Global Enterprise Plc', 'የጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ አካል',
  'TEM', '#00AEEF',
  'Grade-1 ElectroMechanical & Water Treatment Works', 'የደረጃ 1 ኤሌክትሮሜካኒካል እና የውሃ ማጣሪያ ስራዎች',
  'Pioneer Grade-1 contractor executing water supply systems, wastewater treatment plants (WWTP), industrial automation, testing, commissioning, and O&M.',
  'በውሃ አቅርቦት ስርዓቶች፣ በፍሳሽ ውሃ ማጣሪያ ጣቢያዎች (WWTP)፣ በአውቶሜሽን፣ በሙከራ፣ በኮሚሽኒንግ እና ጥገና ላይ ቀዳሚ የደረጃ 1 ተቋራጭ።',
  'As a Grade-1 electromechanical and water works division within Tsemex Global Enterprise Plc, this unit pioneered advanced wastewater treatment technology integration across Ethiopia.\n\nKey engagements include the Addis Ababa 5-Package WWTP program, the GIZ 15-university wastewater project, Aksum University WWTP, Dessie Fecal Sludge Treatment Plant, and Wukro Water Supply & Sanitation.',
  'በጸሜክስ ግሎባል ኢንተርፕራይዝ ስር ያለው ይህ የደረጃ 1 ክፍል ዘመናዊ የፍሳሽ ውሃ ማጣሪያ ቴክኖሎጂን ወደ ኢትዮጵያ በማስተዋወቅ ቀዳሚ ነው።\n\nከዋና ስራዎቹ መካከል የአዲስ አበባ 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች፣ የGIZ 15 ዩኒቨርሲቲዎች ፕሮጀክት፣ የአክሱም ዩኒቨርሲቲ፣ የደሴ እና የውቅሮ ፕሮጀክቶች ይገኙበታል።',
  '/images/unit_electromechanical_1798289258310.jpg', '/images/hero_electromechanical_1798300103652.jpg',
  'Tsemex Grade-I ElectroMechanical — Engineering', 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል — ምህንድስና',
  'info@tsemex.com', '+251 11 557 5005',
  'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
  'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  5, 1
),
(
  6, 'tsemex-trading-house', NULL, 'unit', 1,
  'Tsemex Trading House', 'ጸሜክስ ትሬዲንግ ሀውስ',
  'Tsemex Trading House', 'ጸሜክስ ትሬዲንግ ሀውስ',
  'Part of Tsemex Global Enterprise Plc', 'የጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ አካል',
  'TTH', '#ED1C24',
  'Industrial Imports & Global Agro-Product Exports', 'የኢንዱስትሪ አስመጪ እና የግብርና ምርቶች ኤክስፖርት',
  'Importing water-related equipment, pumps, generators, pipes, and industrial machinery while exporting Ethiopian coffee, oilseeds, and pulses globally.',
  'የውሃ ስራ እቃዎችን፣ ፓምፖችን፣ ጄኔሬተሮችን እና ቱቦዎችን ያስመጣል፤ የኢትዮጵያ ቡና፣ የቅባት እህሎች እና ጥራጥሬዎችን ወደ ውጭ ይልካል።',
  'Rooted in Tsemex''s founding business launched in 2001, Tsemex Trading House operates both import supply chains and export trade corridors linking Ethiopia with international markets.\n\nImports serve government and international tenders across water products, machinery, pumps, generators, pipes, and fittings. Exports supply coffee beans, soybeans, sesame seeds, and pulses to markets including the USA, Turkey, Europe, Dubai, and Saudi Arabia.',
  'በ2001 በተጀመረው የጸሜክስ መስራች ስራ ላይ የተመሰረተው ጸሜክስ ትሬዲንግ ሀውስ የአስመጪ እና የላኪ ንግድ ስራዎችን ያከናውናል።\n\nበአስመጪ ዘርፍ የውሃ እቃዎች፣ ማሽነሪዎች፣ ፓምፖች፣ ጄኔሬተሮችና ቱቦዎችን ያቀርባል። በኤክስፖርት ዘርፍ ቡና፣ አኩሪ አተር፣ ሰሊጥ እና ጥራጥሬዎችን ወደ አሜሪካ፣ ቱርክ፣ አውሮፓ፣ ዱባይ እና ሳዑዲ አረቢያ ይልካል።',
  '/images/hero_trading_house_1798300103939.jpg', '/images/hero_trading_house_1798300103939.jpg',
  'Tsemex Trading House — Import & Export Desk', 'ጸሜክስ ትሬዲንግ ሀውስ — አስመጪ እና ላኪ ክፍል',
  'info@tsemex.com', '+251 11 557 5005',
  'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
  'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  6, 1
);

-- Hero Slides (Ordered 1–6 matching Companies)
INSERT INTO `hero_slides` (
  `company_id`, `eyebrow_en`, `eyebrow_am`, `headline_en`, `headline_am`,
  `description_en`, `description_am`, `image_url`, `cta_label_en`, `cta_label_am`,
  `cta_url`, `open_in_new_tab`, `sort_order`, `is_active`
)
SELECT
  `id`, `relationship_label_en`, `relationship_label_am`, `name_en`, `name_am`,
  `summary_en`, `summary_am`, `hero_image`, 'Discover More', 'ተጨማሪ ይመልከቱ',
  CONCAT('/companies/', `slug`),
  CASE WHEN `tier` = 'direct' THEN 1 ELSE 0 END,
  `sort_order`, 1
FROM `companies`
ORDER BY `sort_order` ASC;

-- Company Activities
INSERT INTO `company_activities` (`company_id`, `activity_en`, `activity_am`, `sort_order`) VALUES
(1, 'Unified governance of Tsemex Real Estate, Grade-I ElectroMechanical, and Trading House', 'የጸሜክስ ሪል እስቴት፣ ኤሌክትሮሜካኒካል እና ትሬዲንግ ሀውስ ወጥ አመራር', 1),
(1, 'Water supply and wastewater treatment plant (WWTP) engineering', 'የውሃ አቅርቦት እና የፍሳሽ ውሃ ማጣሪያ ጣቢያ ምህንድስና', 2),
(1, 'Luxury residential suites and international hospitality developments', 'የቅንጦት መኖሪያ አፓርታማዎች እና ዓለም አቀፍ የሆቴል ልማቶች', 3),
(1, 'Industrial equipment imports and Ethiopian agro-product exports', 'የኢንዱስትሪ መሳሪያዎች ማስመጣት እና የግብርና ምርቶች ኤክስፖርት', 4),
(2, 'Luxury apartment and multi-storey hotel construction (BC-1)', 'የቅንጦት አፓርታማዎች እና ባለብዙ ፎቅ ሆቴሎች ግንባታ (BC-1)', 1),
(2, 'Water supply pipelines and reservoir foundation civil works (WWC-1)', 'የውሃ አቅርቦት መስመሮች እና የማጠራቀሚያ መሰረት ስራዎች (WWC-1)', 2),
(2, 'Industrial park pre-treatment civil construction', 'የኢንዱስትሪ ፓርክ ቅድመ-ማጣሪያ ሲቪል ግንባታዎች', 3),
(2, 'Heavy construction machinery and vehicle rentals', 'የከባድ ግንባታ ማሽነሪዎች እና ተሽከርካሪዎች ኪራይ', 4),
(3, 'Strategic equity and real-asset investment assessment', 'የስትራቴጂክ ኢንቨስትመንት እና የንብረት ግምገማ', 1),
(3, 'Portfolio governance and operational alignment', 'የፖርትፎሊዮ አስተዳደር እና የአሰራር ማጣጣም', 2),
(3, 'Institutional co-investment and joint venture structuring', 'የጋራ ኢንቨስትመንት እና የአጋርነት ማዋቀር', 3),
(4, 'Luxury furnished residences (Tsemex Suites Sar-Bet)', 'የቅንጦት የተሟሉ መኖሪያ አፓርታማዎች (ጸሜክስ ስዊትስ ሳርቤት)', 1),
(4, 'Flagship residential towers in Bisrate Gebriel', 'በብስራተ ገብርኤል ዋና የመኖሪያ ህንጻዎች', 2),
(4, 'International 5-star hospitality development (MGallery by Sofitel)', 'ዓለም አቀፍ ባለ 5 ኮከብ ሆቴል ልማት (ኤምጋለሪ ባይ ሶፊቴል)', 3),
(5, 'Wastewater Treatment Plants (WWTP) design, supply & installation', 'የፍሳሽ ውሃ ማጣሪያ ጣቢያዎች (WWTP) ዲዛይን፣ አቅርቦትና ተከላ', 1),
(5, 'Urban and institutional water supply electromechanical works', 'የከተማ እና ተቋማዊ የውሃ አቅርቦት ኤሌክትሮሜካኒካል ስራዎች', 2),
(5, 'Industrial automation, electrical switchgear & pumping stations', 'ኢንዱስትሪ አውቶሜሽን፣ ኤሌክትሪክ ስዊችጊር እና የፓምፕ ጣቢያዎች', 3),
(5, 'Testing, commissioning, operation & maintenance (O&M)', 'ሙከራ፣ ኮሚሽኒንግ፣ ኦፕሬሽን እና ጥገና (O&M)', 4),
(6, 'Import of water equipment, pumps, generators, pipes & fittings', 'የውሃ እቃዎች፣ ፓምፖች፣ ጄኔሬተሮች እና ቱቦዎች ማስመጣት', 1),
(6, 'Participation in government and international supply tenders', 'በመንግስታዊ እና ዓለም አቀፍ የአቅርቦት ጨረታዎች መሳተፍ', 2),
(6, 'Export of coffee beans, sesame seeds, soybeans & pulses', 'የቡና፣ ሰሊጥ፣ አኩሪ አተር እና ጥራጥሬ ኤክስፖርት', 3),
(6, 'Export markets: USA, Turkey, Europe, Dubai & Saudi Arabia', 'የኤክስፖርት መዳረሻዎች፦ አሜሪካ፣ ቱርክ፣ አውሮፓ፣ ዱባይ እና ሳዑዲ አረቢያ', 4);

-- Company Services
INSERT INTO `company_services` (`company_id`, `title_en`, `title_am`, `description_en`, `description_am`, `sort_order`) VALUES
(1, 'Water & Waste Treatment Solutions', 'የውሃ እና ፍሳሽ ማጣሪያ መፍትሄዎች', 'Turnkey design, supply, electromechanical installation, automation, testing, and commissioning of WWTPs and water supply networks.', 'የውሃ እና ፍሳሽ ማጣሪያ ጣቢያዎችን ዲዛይን፣ አቅርቦት፣ ተከላ፣ አውቶሜሽን እና ኮሚሽኒንግ ማከናወን።', 1),
(1, 'Hospitality & Real Estate', 'ሆስፒታሊቲ እና ሪል እስቴት', 'Flagship residences such as Tsemex Suites (Sarbet & Bisrate Gebriel) and international hotel partnerships including MGallery by Sofitel.', 'ጸሜክስ ስዊትስ (ሳርቤትና ብስራተ ገብርኤል) እንዲሁም ከዓለም አቀፍ ብራንዶች ጋር የሚሰሩ የሆቴል ፕሮጀክቶች።', 2),
(1, 'Import & Export Trade', 'የአስመጪ እና ላኪ ንግድ', 'Supplying pumps, pipes, generators, and industrial machinery while exporting coffee beans, oilseeds, and pulses worldwide.', 'ፓምፖች፣ ቱቦዎች፣ ጄኔሬተሮች እና ማሽነሪዎችን ማስመጣት፤ ቡና፣ የቅባት እህሎች እና ጥራጥሬዎችን መላክ።', 3),
(2, 'Building Construction (BC-1)', 'የህንጻ ግንባታ (BC-1)', 'Turnkey structural and finishing execution for commercial towers, luxury apartments, and hotels.', 'ለንግድ ህንጻዎች፣ የቅንጦት አፓርታማዎች እና ሆቴሎች ሙሉ የግንባታ አገልግሎት።', 1),
(2, 'Water Works Civil Construction (WWC-1)', 'የውሃ ስራዎች ሲቪል ግንባታ (WWC-1)', 'Civil works, reservoir foundations, pipe supply, and installation for municipal water programs.', 'ለከተማ የውሃ መርሃ-ግብሮች የሲቪል ስራ፣ የማጠራቀሚያ መሰረት እና የቱቦ ዝርጋታ።', 2),
(2, 'Machinery & Equipment Rental', 'የማሽነሪ እና መሳሪያ ኪራይ', 'Reliable heavy construction machinery and vehicle fleet supporting major project sites.', 'ለታላላቅ ፕሮጀክቶች አስተማማኝ የከባድ ግንባታ ማሽነሪዎች እና ተሽከርካሪዎች አቅርቦት።', 3),
(3, 'Capital Deployment & Advisory', 'ካፒታል ማሰማራት እና ምክር', 'Rigorous due diligence and commercial structuring for long-term ventures.', 'ለረጅም ጊዜ ስራዎች ጥልቅ የአዋጭነት ጥናት እና የንግድ መዋቅር ዝግጅት።', 1),
(3, 'Portfolio Stewardship', 'የፖርትፎሊዮ ክትትል', 'Disciplined governance and performance oversight supporting group companies.', 'ለቡድኑ ኩባንያዎች የተጠናከረ የአስተዳደር እና የአፈጻጸም ክትትል።', 2),
(3, 'Partnership Structuring', 'የአጋርነት ማዋቀር', 'Aligning investors, technical operators, and institutional stakeholders.', 'ባለሀብቶችን፣ ቴክኒካል አስፈጻሚዎችን እና ተቋማዊ አጋሮችን ማስተሳሰር።', 3),
(4, 'Luxury Residential Development', 'የቅንጦት መኖሪያ ልማት', 'Smart homes and multi-bedroom apartments built for diplomats, executives, and modern families.', 'ለዲፕሎማቶች፣ ለስራ አስፈጻሚዎች እና ለዘመናዊ ቤተሰቦች የተነደፉ ስማርት ቤቶች እና አፓርታማዎች።', 1),
(4, 'Hospitality Projects', 'የሆስፒታሊቲ ፕሮጀክቶች', 'Developing premier business and luxury hotels in partnership with global hospitality brands.', 'ከዓለም አቀፍ የሆቴል ብራንዶች ጋር በመተባበር ዘመናዊ የንግድ እና የቅንጦት ሆቴሎችን ማልማት።', 2),
(4, 'Property Advisory & Stewardship', 'የንብረት ምክር እና አስተዳደር', 'End-to-end client care from unit viewing and handover to ongoing building services.', 'ከቤት ምርጫና ርክክብ ጀምሮ እስከ ቀጣይነት ያለው የህንጻ አገልግሎት ድረስ ሙሉ ድጋፍ።', 3),
(5, 'Water & Wastewater Engineering', 'የውሃ እና ፍሳሽ ምህንድስና', 'Package WWTPs, fecal sludge treatment facilities, and municipal water supply networks.', 'ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች፣ የደረቅ ቆሻሻ ውሃ ማጣሪያ እና የከተማ የውሃ መስመሮች።', 1),
(5, 'Electrical & Automation Systems', 'ኤሌክትሪክ እና አውቶሜሽን ስርዓቶች', 'Medium/low voltage distribution, control panels, instrumentation, and SCADA automation.', 'የኃይል ማከፋፈያ፣ የመቆጣጠሪያ ፓነሎች እና የSCADA አውቶሜሽን ስራዎች።', 2),
(5, 'Commissioning & O&M', 'ኮሚሽኒንግ እና ጥገና', 'Performance testing, operator training, and scheduled preventive maintenance.', 'የአፈጻጸም ሙከራ፣ የባለሙያ ስልጠና እና መደበኛ የጥገና አገልግሎት።', 3),
(6, 'Technical & Industrial Imports', 'ቴክኒካል እና ኢንዱስትሪ አስመጪ', 'Verified sourcing of industrial machinery, generators, water pumps, pipes, and fittings for major tenders.', 'ለታላላቅ ጨረታዎች የኢንዱስትሪ ማሽነሪ፣ ጄኔሬተር፣ የውሃ ፓምፕ እና ቱቦዎች አቅርቦት።', 1),
(6, 'Agro-Product Exports', 'የግብርና ምርቶች ኤክስፖርት', 'Quality-checked Ethiopian coffee, oilseeds, and pulses exported to international buyers.', 'ጥራታቸውን የጠበቁ የኢትዮጵያ ቡና፣ የቅባት እህሎች እና ጥራጥሬዎችን ወደ ዓለም ገበያ መላክ።', 2),
(6, 'Logistics & Supply Coordination', 'ሎጅስቲክስ እና አቅርቦት ቅንጅት', 'Streamlined freight forwarding, customs documentation, and reliable delivery tracking.', 'ቀልጣፋ የጭነት ማስተላለፍ፣ የጉምሩክ ሰነድ ስራ እና አስተማማኝ አቅርቦት።', 3);

-- Projects
INSERT INTO `projects` (
  `id`, `slug`, `company_id`, `title_en`, `title_am`, `status`,
  `category_en`, `category_am`, `location_en`, `location_am`,
  `timeframe_label_en`, `timeframe_label_am`, `summary_en`, `summary_am`,
  `description_en`, `description_am`, `cover_image`, `sort_order`, `is_featured`, `is_published`
) VALUES
(
  1, 'addis-ababa-package-wwtp', 5,
  'Addis Ababa Package Wastewater Treatment Plants', 'የአዲስ አበባ ፓኬጅ የፍሳሽ ውሃ ማጣሪያ ጣቢያዎች',
  'completed', 'Water & Wastewater', 'ውሃ እና ፍሳሽ ማጣሪያ',
  'Addis Ababa, Ethiopia', 'አዲስ አበባ፣ ኢትዮጵያ',
  'Verified tsemex.com Record', 'ከ tsemex.com የተገኘ',
  'Design, supply, installation, and commissioning of 5 package WWTPs (400 m³/day to 4,000 m³/day capacity) for the Addis Ababa Water & Sanitation Development & Rehabilitation Project Office.',
  'ለአዲስ አበባ ውሃ እና ፍሳሽ ልማት ፕሮጀክት ጽ/ቤት ከ400 እስከ 4,000 ሜትር ኩብ/ቀን አቅም ያላቸው 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች ዲዛይን፣ አቅርቦትና ተከላ።',
  'Commissioned by the Addis Ababa Water and Sanitation Development & Rehabilitation Project Office, this program delivered five modern package wastewater treatment plants scaling between 400 m³/day and 4,000 m³/day.',
  'በአዲስ አበባ ውሃ እና ፍሳሽ ልማትና መልሶ ግንባታ ፕሮጀክት ጽ/ቤት የተሰጠው ይህ ፕሮጀክት ከ400 እስከ 4,000 ሜ³/ቀን አቅም ያላቸው አምስት ዘመናዊ ጣቢያዎችን አቅርቧል።',
  '/images/unit_electromechanical_1798289258310.jpg', 1, 1, 1
),
(
  2, 'giz-university-wastewater-project', 5,
  'GIZ 15-University Wastewater Treatment Project', 'የGIZ 15 ዩኒቨርሲቲዎች የፍሳሽ ውሃ ማጣሪያ ፕሮጀክት',
  'completed', 'Water & MEP Engineering', 'ውሃ እና ኤሌክትሮሜካኒካል',
  '15 Public Universities, Ethiopia', '15 ዩኒቨርሲቲዎች፣ ኢትዮጵያ',
  'In Collaboration with GIZ', 'ከGIZ ጋር በመተባበር',
  'Electromechanical design, material supply, installation, and testing of wastewater treatment plants across 15 universities in collaboration with German Development Cooperation (GIZ).',
  'ከጀርመን ልማት ትብብር (GIZ) ጋር በመተባበር በ15 ዩኒቨርሲቲዎች የተከናወነ የኤሌክትሮሜካኒካል ዲዛይን፣ አቅርቦት፣ ተከላ እና ሙከራ።',
  'Executed across fifteen university campuses in partnership with GIZ, delivering sustainable institutional wastewater treatment infrastructure built for reliable long-term campus operations.',
  'ከGIZ ጋር በመተባበር በአስራ አምስት ዩኒቨርሲቲዎች ውስጥ ዘላቂ የፍሳሽ ውሃ ማጣሪያ መሰረተ-ልማት ተገንብቷል።',
  '/images/company_global_enterprise_1798289256527.jpg', 2, 1, 1
),
(
  3, 'gereb-segen-water-supply', 2,
  'Gereb Segen Water Supply Project (Mekelle)', 'የገረብ ሰገን የውሃ አቅርቦት ፕሮጀክት (መቐለ)',
  'completed', 'Civil & Water Works', 'ሲቪል እና የውሃ ስራዎች',
  'Mekelle, Tigray Region, Ethiopia', 'መቐለ፣ ኢትዮጵያ',
  'JV with Raycon Construction', 'ከሬይኮን ጋር በሽርክና',
  'Civil works, pipe supply, and installation commissioned via the Tigray Water Resource Bureau in joint venture between Tsemex and Raycon Construction.',
  'በትግራይ ውሃ ሀብት ቢሮ አማካኝነት በጸሜክስ እና ሬይኮን ኮንስትራክሽን ሽርክና የተከናወነ የሲቪል ስራ፣ የቱቦ አቅርቦት እና ዝርጋታ።',
  'A major municipal water infrastructure undertaking delivered in joint venture with Raycon Construction, covering heavy civil works, pipeline procurement, and field installation.',
  'በሬይኮን ኮንስትራክሽን ሽርክና የተከናወነ ታላቅ የከተማ ውሃ አቅርቦት መሰረተ-ልማት ፕሮጀክት።',
  '/images/company_raycon_construction_1798289258032.jpg', 3, 1, 1
),
(
  4, 'tsemex-suites-sarbet-bisrate', 4,
  'Tsemex Suites (Sarbet & Bisrate Gebriel)', 'ጸሜክስ ስዊትስ (ሳርቤት እና ብስራተ ገብርኤል)',
  'completed', 'Real Estate & Hospitality', 'ሪል እስቴት እና ሆስፒታሊቲ',
  'Sarbet & Bisrate Gebriel, Addis Ababa', 'ሳርቤት እና ብስራተ ገብርኤል፣ አዲስ አበባ',
  'Flagship Residences', 'ዋና የመኖሪያ ፕሮጀክቶች',
  'Upscale furnished 3–4 bedroom diplomatic residences at Tsemex Suites Sar-Bet and flagship Suite 1 & 2 developments in Bisrate Gebriel.',
  'በሳርቤት ባለ 3–4 መኝታ ቤት የተሟሉ መኖሪያዎች እንዲሁም በብስራተ ገብርኤል ጸሜክስ ስዊት 1 እና 2።',
  'Positioned in premier Addis Ababa neighborhoods close to diplomatic missions and international schools, Tsemex Suites combine modern interior comfort with enduring architectural quality.',
  'ለዲፕሎማቲክ ተቋማትና ዓለም አቀፍ ትምህርት ቤቶች ቅርብ በሆኑ ቦታዎች የተገነቡ ዘመናዊ የመኖሪያ አፓርታማዎች።',
  '/images/about_corporate_architecture_1798289257224.jpg', 4, 1, 1
),
(
  5, 'mgallery-by-sofitel-addis', 4,
  'MGallery by Sofitel — 5-Star Luxury Hotel', 'ኤምጋለሪ ባይ ሶፊቴል — ባለ 5 ኮከብ ሆቴል',
  'ongoing', 'Hospitality Development', 'የሆስፒታሊቲ ልማት',
  'Addis Ababa, Ethiopia', 'አዲስ አበባ፣ ኢትዮጵያ',
  'Agreement with Accor Hotels', 'ከአኮር ሆቴልስ ጋር ስምምነት',
  'Landmark 5-star luxury hotel development featuring 221 rooms and multiple food & beverage outlets in partnership with Accor Hotels.',
  'ከአኮር ሆቴልስ ጋር በመተባበር 221 ክፍሎች እና በርካታ ምግብና መጠጥ አገልግሎቶችን ያካተተ ባለ 5 ኮከብ የሆቴል ልማት።',
  'Tsemex Hotels & Business signed a hospitality agreement with Accor Hotels to bring the distinguished MGallery by Sofitel 5-star brand to Addis Ababa, expanding international-standard accommodation capacity.',
  'ጸሜክስ ሆቴልስ እና ቢዝነስ ከአኮር ሆቴልስ ጋር የ221 ክፍሎች ባለ 5 ኮከብ ኤምጋለሪ ባይ ሶፊቴል ሆቴል ለማልማት ስምምነት ፈርሟል።',
  '/images/hero_tsemex_skyline_1798289257219.jpg', 5, 0, 1
),
(
  6, 'kombolcha-pretreatment-works', 2,
  'Kombolcha Industrial Park Pre-Treatment Works', 'የኮምቦልቻ ኢንዱስትሪ ፓርክ ቅድመ-ማጣሪያ ስራዎች',
  'ongoing', 'Industrial Infrastructure', 'የኢንዱስትሪ መሰረተ-ልማት',
  'Kombolcha, Ethiopia', 'ኮምቦልቻ፣ ኢትዮጵያ',
  'Industrial Water Infrastructure', 'የኢንዱስትሪ ውሃ መሰረተ-ልማት',
  'Industrial pre-treatment civil and water engineering infrastructure supporting manufacturing wastewater compliance at Kombolcha Industrial Park.',
  'በኮምቦልቻ ኢንዱስትሪ ፓርክ የኢንዱስትሪ ፍሳሽ ውሃ ቅድመ-ማጣሪያ ሲቪል እና የውሃ ምህንድስና ስራ።',
  'Focused on industrial wastewater pre-treatment infrastructure, combining Raycon Construction''s civil contracting strengths with Tsemex''s deep water-treatment engineering background.',
  'የሬይኮን ኮንስትራክሽን የሲቪል ግንባታ አቅምን ከጸሜክስ የውሃ ማጣሪያ ልምድ ጋር በማቀናጀት የሚከናወን ፕሮጀክት።',
  '/images/company_rezu_investment_1798289257359.jpg', 6, 0, 1
);

-- Project Highlights
INSERT INTO `project_highlights` (`project_id`, `highlight_en`, `highlight_am`, `sort_order`) VALUES
(1, '5 package WWTP installations (400 – 4,000 m³/day)', '5 ፓኬጅ WWTP ተከላዎች (400 – 4,000 ሜ³/ቀን)', 1),
(1, 'Complete design, supply, installation & commissioning', 'ሙሉ ዲዛይን፣ አቅርቦት፣ ተከላ እና ኮሚሽኒንግ', 2),
(1, 'Process automation and operator handover training', 'የስራ ሂደት አውቶሜሽን እና የኦፕሬተር ስልጠና', 3),
(2, 'Electromechanical execution across 15 university campuses', 'በ15 ዩኒቨርሲቲዎች የኤሌክትሮሜካኒካል ስራ', 1),
(2, 'Equipment supply, testing, and commissioning', 'የመሳሪያ አቅርቦት፣ ሙከራ እና ኮሚሽኒንግ', 2),
(2, 'Partnership with German Development Cooperation (GIZ)', 'ከጀርመን ልማት ትብብር (GIZ) ጋር አጋርነት', 3),
(3, 'Civil infrastructure and water reservoir foundation works', 'የሲቪል መሰረተ-ልማት እና የውሃ ማጠራቀሚያ መሰረት ስራ', 1),
(3, 'Municipal pipeline supply and installation', 'የውሃ ቱቦ አቅርቦት እና ዝርጋታ', 2),
(3, 'Tigray Water Resource Bureau mandate', 'በትግራይ ውሃ ሀብት ቢሮ የተሰጠ ፕሮጀክት', 3),
(4, 'Luxury furnished 3 to 4 bedroom suites in Sarbet', 'በሳርቤት የተሟሉ ባለ 3–4 መኝታ ስዊትስ', 1),
(4, 'Tsemex Suite 1 & 2 flagship properties in Bisrate Gebriel', 'በብስራተ ገብርኤል ጸሜክስ ስዊት 1 እና 2', 2),
(5, '221 luxury guest rooms and suites', '221 የቅንጦት እንግዳ ማረፊያ ክፍሎች', 1),
(5, 'Multiple specialty food & beverage outlets', 'በርካታ የምግብ እና መጠጥ አገልግሎቶች', 2),
(5, 'International brand standards with Accor Hotels', 'ከአኮር ሆቴልስ ጋር ዓለም አቀፍ ደረጃ', 3),
(6, 'Pre-treatment civil works and process basins', 'የቅድመ-ማጣሪያ ሲቪል ስራዎች እና ገንዳዎች', 1),
(6, 'Environmental compliance water engineering', 'አካባቢን የጠበቀ የውሃ ምህንድስና', 2);

-- Project Gallery
INSERT INTO `project_gallery` (`project_id`, `image_url`, `sort_order`) VALUES
(1, '/images/unit_electromechanical_1798289258310.jpg', 1),
(1, '/images/company_global_enterprise_1798289256527.jpg', 2),
(2, '/images/company_global_enterprise_1798289256527.jpg', 1),
(2, '/images/unit_electromechanical_1798289258310.jpg', 2),
(3, '/images/company_raycon_construction_1798289258032.jpg', 1),
(3, '/images/unit_electromechanical_1798289258310.jpg', 2),
(4, '/images/about_corporate_architecture_1798289257224.jpg', 1),
(4, '/images/company_global_enterprise_1798289256527.jpg', 2),
(5, '/images/hero_tsemex_skyline_1798289257219.jpg', 1),
(5, '/images/about_corporate_architecture_1798289257224.jpg', 2),
(6, '/images/company_rezu_investment_1798289257359.jpg', 1),
(6, '/images/company_raycon_construction_1798289258032.jpg', 2);

-- Team Members
INSERT INTO `team_members` (
  `code`, `name_en`, `name_am`, `role_title_en`, `role_title_am`,
  `entity_name_en`, `entity_name_am`, `monogram`, `bio_en`, `bio_am`,
  `linkedin_url`, `email`, `sort_order`, `is_published`
) VALUES
('member-1', 'Executive Name Pending Upload', 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል', 'Group Chief Executive Officer', 'የቡድኑ ዋና ስራ አስፈጻሚ', 'Tsemex Business Group', 'ጸሜክስ ቢዝነስ ግሩፕ', 'TBG', 'Provides strategic leadership, governance oversight, and unified corporate direction across all Tsemex companies and sister entities.', 'በሁሉም የጸሜክስ ኩባንያዎች ላይ ስትራቴጂካዊ አመራር እና ወጥ የሆነ የአስተዳደር አቅጣጫ ይሰጣል።', '#linkedin', 'info@tsemex.com', 1, 1),
('member-2', 'Executive Name Pending Upload', 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል', 'Managing Director', 'ማኔጂንግ ዳይሬክተር', 'Tsemex Global Enterprise Plc', 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ', 'TGE', 'Directs Grade-1 electromechanical engineering, real estate, hospitality, and international trading operations under one integrated system.', 'የደረጃ 1 ኤሌክትሮሜካኒካል፣ ሪል እስቴት፣ ሆስፒታሊቲ እና የአስመጪ-ላኪ ንግድ ስራዎችን ይመራል።', '#linkedin', NULL, 2, 1),
('member-3', 'Executive Name Pending Upload', 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል', 'Managing Director', 'ማኔጂንግ ዳይሬክተር', 'Rezu Investment Group', 'ረዙ ኢንቨስትመንት ግሩፕ', 'RIG', 'Leads strategic investment evaluation, capital governance, and institutional partnership structuring.', 'የስትራቴጂካዊ ኢንቨስትመንት ግምገማ፣ ካፒታል አስተዳደር እና ተቋማዊ አጋርነትን ይመራል።', '#linkedin', NULL, 3, 1),
('member-4', 'Executive Name Pending Upload', 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል', 'Managing Director', 'ማኔጂንግ ዳይሬክተር', 'Raycon Construction', 'ሬይኮን ኮንስትራክሽን', 'RCN', 'Oversees Grade-1 building (BC-1) and water works (WWC-1) contracting, civil infrastructure, and heavy machinery rental operations.', 'የደረጃ 1 የህንጻ (BC-1) እና የውሃ ስራዎች (WWC-1) ኮንትራክቲንግ እና የማሽነሪ ኪራይ ስራዎችን ይመራል።', '#linkedin', NULL, 4, 1);

-- Testimonials
INSERT INTO `testimonials` (
  `code`, `entry_type`, `image_url`, `image_label_en`, `image_label_am`,
  `quote_en`, `quote_am`, `person_name_en`, `person_name_am`,
  `designation_en`, `designation_am`, `organization_en`, `organization_am`,
  `sort_order`, `is_published`
) VALUES
('test-img-1', 'image', '/images/unit_electromechanical_1798289258310.jpg', 'Water & Wastewater Commissioning Certificate Slot', 'የውሃ እና ፍሳሽ ማጣሪያ የምስክር ወረቀት ፎቶ ቦታ', NULL, NULL, 'Uploaded Testimonial Photo #1', 'የምስክርነት ፎቶ #1', 'Project Completion & Appreciation Letter', 'የፕሮጀክት ማጠናቀቂያ እና ምስጋና ደብዳቤ', 'Ready for Admin Upload', 'በአስተዳደር ዳሽቦርድ ይጫናል', 1, 1),
('test-img-2', 'image', '/images/company_global_enterprise_1798289256527.jpg', 'Client Recognition & Certificate Slot', 'የደንበኛ እውቅና እና ምስክር ወረቀት ፎቶ ቦታ', NULL, NULL, 'Uploaded Testimonial Photo #2', 'የምስክርነት ፎቶ #2', 'Official Partner Letter / Award', 'ይፋዊ የአጋርነት ደብዳቤ / ሽልማት', 'Ready for Admin Upload', 'በአስተዳደር ዳሽቦርድ ይጫናል', 2, 1),
('test-img-3', 'image', '/images/company_raycon_construction_1798289258032.jpg', 'Construction Delivery Endorsement Slot', 'የግንባታ አፈጻጸም ምስክርነት ፎቶ ቦታ', NULL, NULL, 'Uploaded Testimonial Photo #3', 'የምስክርነት ፎቶ #3', 'Site Handover & Appreciation Photo', 'የፕሮጀክት ርክክብ እና ምስጋና ፎቶ', 'Ready for Admin Upload', 'በአስተዳደር ዳሽቦርድ ይጫናል', 3, 1),
('test-text-1', 'text', NULL, NULL, NULL, 'Superior quality, robust engineering, unswerving business ethics, and transparency remain the standard expected on every collaborative water and building program.', 'የላቀ ጥራት፣ ጠንካራ ምህንድስና፣ የጸና የንግድ ስነ-ምግባር እና ግልጽነት በእያንዳንዱ የትብብር ፕሮጀክት ላይ መሰረታዊ መመዘኛ ናቸው።', 'Institutional Partner Perspective', 'የተቋማዊ አጋር እይታ', 'Sample Text Entry (Editable via CMS)', 'ናሙና የጽሁፍ ምስክርነት', NULL, NULL, 4, 1);

-- Separate Clients Table
INSERT INTO `clients` (`code`, `name`, `sector`, `short_code`, `description_en`, `description_am`, `verified_from_source`, `sort_order`, `is_published`) VALUES
('c-aawsa', 'AAWSDRPO', 'Water & Infrastructure', 'AAW', 'Addis Ababa Water & Sanitation Development & Rehabilitation Project Office — 5 package wastewater treatment plants.', 'የአዲስ አበባ ውሃ እና ፍሳሽ ልማትና መልሶ ግንባታ ፕሮጀክት ጽ/ቤት — 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች።', 1, 1, 1),
('c-twrb', 'Tigray Water Resource Bureau', 'Water & Infrastructure', 'TWR', 'Gereb Segen Water Supply Project (Mekelle) commissioning authority.', 'የገረብ ሰገን የውሃ አቅርቦት ፕሮጀክት (መቐለ) ባለቤት ተቋም።', 1, 2, 1),
('c-slot-1', 'Client Logo Slot 01', 'Water & Infrastructure', 'CL 01', 'Upload official municipal or institutional client PNG/SVG logo via Admin Dashboard.', 'ይፋዊ የማዘጋጃ ቤት ወይም ተቋማዊ ደንበኛ ሎጎ በአስተዳደር ዳሽቦርድ ይጫናል።', 0, 3, 1),
('c-slot-2', 'Client Logo Slot 02', 'Hospitality & Real Estate', 'CL 02', 'Upload official corporate or university client logo preserving natural proportions.', 'የመጀመሪያውን መጠን ሳያዛባ ይፋዊ የደንበኛ ሎጎ ይጫናል።', 0, 4, 1),
('c-slot-3', 'Client Logo Slot 03', 'Supply & Commercial', 'CL 03', 'Upload industrial park or public sector commissioning client logo.', 'የኢንዱስትሪ ፓርክ ወይም የመንግስት ተቋም ደንበኛ ሎጎ ይጫናል።', 0, 5, 1),
('c-slot-4', 'Client Logo Slot 04', 'Water & Infrastructure', 'CL 04', 'Upload regional bureau or institutional client logo via Admin Dashboard.', 'የክልል ቢሮ ወይም ተቋማዊ ደንበኛ ሎጎ በአስተዳደር ዳሽቦርድ ይጫናል።', 0, 6, 1);

-- Separate Partners Table
INSERT INTO `partners` (`code`, `name`, `sector`, `short_code`, `description_en`, `description_am`, `verified_from_source`, `sort_order`, `is_published`) VALUES
('p-giz', 'GIZ', 'International Cooperation', 'GIZ', 'German Development Cooperation — collaborated on 15-university wastewater treatment plants.', 'የጀርመን ልማት ትብብር — በ15 ዩኒቨርሲቲዎች የፍሳሽ ማጣሪያ ጣቢያ ፕሮጀክት ትብብር።', 1, 1, 1),
('p-accor', 'Accor Hotels', 'Hospitality & Real Estate', 'ACC', 'Hospitality brand partner for MGallery by Sofitel (221-room 5-star hotel).', 'ለኤምጋለሪ ባይ ሶፊቴል (221 ክፍሎች ባለ 5 ኮከብ ሆቴል) የሆስፒታሊቲ አጋር።', 1, 2, 1),
('p-slot-1', 'Partner Logo Slot 01', 'Supply & Commercial', 'PT 01', 'Upload international OEM equipment supplier or commercial partner PNG/SVG logo.', 'የዓለም አቀፍ መሳሪያ አቅራቢ ወይም የንግድ አጋር ሎጎ ይጫናል።', 0, 3, 1),
('p-slot-2', 'Partner Logo Slot 02', 'International Cooperation', 'PT 02', 'Upload official development cooperation or engineering partner logo.', 'ይፋዊ የልማት ትብብር ወይም የምህንድስና አጋር ሎጎ ይጫናል።', 0, 4, 1),
('p-slot-3', 'Partner Logo Slot 03', 'Supply & Commercial', 'PT 03', 'Upload banking, trade finance, or logistics partner logo preserving proportions.', 'የባንክ፣ የንግድ ፋይናንስ ወይም የሎጅስቲክስ አጋር ሎጎ ይጫናል።', 0, 5, 1),
('p-slot-4', 'Partner Logo Slot 04', 'Hospitality & Real Estate', 'PT 04', 'Upload hospitality or institutional real estate partner logo.', 'የሆስፒታሊቲ ወይም የሪል እስቴት አጋር ሎጎ ይጫናል።', 0, 6, 1);

-- News Articles
INSERT INTO `news_articles` (
  `id`, `slug`, `category`, `title_en`, `title_am`, `date_label_en`, `date_label_am`,
  `read_time`, `excerpt_en`, `excerpt_am`, `cover_image`, `is_featured`, `is_published`
) VALUES
(1, 'tsemex-group-unified-digital-platform', 'Corporate', 'Tsemex Business Group Unveils Modern Bilingual Corporate Platform', 'ጸሜክስ ቢዝነስ ግሩፕ ዘመናዊ ባለ ሁለት ቋንቋ ድህረ-ገጽ አስተዋወቀ', 'Corporate Update', 'የድርጅት ዜና', '3 min', 'Bringing Tsemex Global Enterprise Plc, Rezu Investment Group, Raycon Construction, and three specialized units together in English and Amharic.', 'ጸሜክስ ግሎባል ኢንተርፕራይዝ፣ ረዙ ኢንቨስትመንት ግሩፕ፣ ሬይኮን ኮንስትራክሽን እና ሶስት ልዩ ክፍሎችን በእንግሊዝኛ እና በአማርኛ አቀናጅቷል።', '/images/hero_tsemex_skyline_1798289257219.jpg', 1, 1),
(2, 'pioneering-wastewater-treatment-ethiopia', 'Water & MEP', 'Advancing Clean Water & Wastewater Treatment Across Ethiopian Institutions', 'በኢትዮጵያ ተቋማት የንጹህ ውሃ እና የፍሳሽ ማጣሪያ ስራዎችን ማስፋፋት', 'Engineering Highlight', 'የምህንድስና ትኩረት', '4 min', 'From the Addis Ababa 5-package WWTP program to 15 public universities in partnership with GIZ.', 'ከአዲስ አበባ 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች እስከ GIZ የ15 ዩኒቨርሲቲዎች ፕሮጀክት።', '/images/unit_electromechanical_1798289258310.jpg', 0, 1),
(3, 'hospitality-mgallery-sofitel-partnership', 'Real Estate', 'Expanding Hospitality: MGallery by Sofitel & Tsemex Suites', 'የሆስፒታሊቲ እድገት፦ ኤምጋለሪ ባይ ሶፊቴል እና ጸሜክስ ስዊትስ', 'Hospitality Update', 'የሆስፒታሊቲ ዜና', '3 min', 'Bringing 5-star hospitality in partnership with Accor Hotels alongside luxury residential suites in Sarbet and Bisrate Gebriel.', 'ከአኮር ሆቴልስ ጋር ባለ 5 ኮከብ ሆቴል እንዲሁም በሳርቤትና ብስራተ ገብርኤል የቅንጦት መኖሪያ አፓርታማዎች።', '/images/about_corporate_architecture_1798289257224.jpg', 0, 1),
(4, 'raycon-bc1-wwc1-capabilities', 'Construction', 'Raycon Construction: Dual Grade-1 Strength in Building & Water Works', 'ሬይኮን ኮንስትራክሽን፦ በህንጻ እና በውሃ ስራዎች ድርብ የደረጃ 1 አቅም', 'Construction Briefing', 'የግንባታ መረጃ', '3 min', 'Combining BC-1 building licenses, WWC-1 water engineering capacity, and heavy machinery rental across major civil works.', 'የBC-1 ህንጻ ግንባታ፣ የWWC-1 የውሃ ስራ ፈቃድ እና የከባድ ማሽነሪ ኪራይን በማቀናጀት ታላላቅ ስራዎችን ማከናወን።', '/images/company_raycon_construction_1798289258032.jpg', 0, 1);

INSERT INTO `news_paragraphs` (`article_id`, `paragraph_en`, `paragraph_am`, `sort_order`) VALUES
(1, 'Established in 2001 as an importer and distributor, Tsemex has expanded into a multi-industry Ethiopian business group with legally independent sister companies managed under a unified system.', 'በ2001 እንደ አስመጪ እና አከፋፋይ የተመሰረተው ጸሜክስ፣ አሁን በተለያዩ ዘርፎች የተሰማሩ እህት ኩባንያዎችን በአንድ ወጥ ስርዓት የሚያስተዳድር ታላቅ የንግድ ቡድን ሆኗል።', 1),
(1, 'This redesigned platform introduces the official Tsemex logo color system, dark and light themes, English and Amharic switching, and dedicated company destinations prepared for subdomain hosting.', 'ይህ አዲስ ድህረ-ገጽ የጸሜክስን ይፋዊ ቀለሞች፣ ብሩህና ጨለማ ገጽታዎችን፣ የእንግሊዝኛና አማርኛ ቋንቋ ምርጫን እና ለእያንዳንዱ ኩባንያ የተለየ ገጽ ያቀርባል።', 2),
(2, 'Tsemex pioneered advanced wastewater treatment technology integration in Ethiopia, delivering reliable package plants ranging from 400 m³/day to 4,000 m³/day capacity alongside automated operation and maintenance.', 'ጸሜክስ ዘመናዊ የፍሳሽ ውሃ ማጣሪያ ቴክኖሎጂን በኢትዮጵያ በማስተዋወቅ ከ400 እስከ 4,000 ሜ³/ቀን አቅም ያላቸውን ጣቢያዎች ገንብቷል።', 1),
(3, 'With flagship residential properties in Sarbet and Bisrate Gebriel and the 221-room MGallery by Sofitel hotel agreement with Accor Hotels, Tsemex continues investing in premier urban hospitality.', 'በሳርቤትና ብስራተ ገብርኤል ባሉ መኖሪያዎች እና ከአኮር ሆቴልስ ጋር በተፈረመው የ221 ክፍል ኤምጋለሪ ባይ ሶፊቴል ሆቴል ልማት ጸሜክስ በዘርፉ ቀጣይነት ያለው እድገት እያስመዘገበ ነው።', 1),
(4, 'Holding both Grade-1 Building Contractor (BC-1) and Grade-1 Water Works Contractor (WWC-1) qualifications, Raycon Construction supports luxury buildings, municipal water supply networks, and industrial pre-treatment infrastructure.', 'የደረጃ 1 የህንጻ እና የውሃ ስራዎች ተቋራጭነት ፈቃድ ያለው ሬይኮን ኮንስትራክሽን ዘመናዊ ህንጻዎችን እና የውሃ መሰረተ-ልማቶችን ይገነባል።', 1);

-- Career Vacancies
INSERT INTO `career_vacancies` (
  `id`, `slug`, `company_id`, `title_en`, `title_am`,
  `department_en`, `department_am`, `employment_type_en`, `employment_type_am`,
  `location_en`, `location_am`, `summary_en`, `summary_am`, `is_open`
) VALUES
(1, 'senior-electromechanical-water-engineer', 5, 'Senior ElectroMechanical / WWTP Engineer', 'ከፍተኛ የኤሌክትሮሜካኒካል / WWTP መሐንዲስ', 'Water & MEP Engineering', 'ውሃ እና ኤሌክትሮሜካኒካል ምህንድስና', 'Full-Time', 'ሙሉ ጊዜ', 'Addis Ababa / Project Sites', 'አዲስ አበባ / የፕሮጀክት ቦታዎች', 'Lead design verification, installation supervision, automation, testing, and commissioning of municipal and institutional WWTP packages.', 'የፍሳሽ ውሃ ማጣሪያ ጣቢያዎች ዲዛይን ማረጋገጫ፣ ተከላ፣ አውቶሜሽን እና ኮሚሽኒንግ ስራዎችን መምራት።', 1),
(2, 'bc1-site-civil-engineer', 2, 'Civil / Site Engineer (BC-1 & WWC-1)', 'ሲቪል / ሳይት መሐንዲስ (BC-1 & WWC-1)', 'Construction Operations', 'የግንባታ ስራዎች', 'Full-Time', 'ሙሉ ጊዜ', 'Addis Ababa / Regional Sites', 'አዲስ አበባ / ክልል ሳይቶች', 'Manage structural concrete, apartment/hotel finishing works, and water-reservoir civil infrastructure with strict safety standards.', 'የህንጻ ግንባታ፣ አፓርታማ/ሆቴል ማጠናቀቂያ እና የውሃ ማጠራቀሚያ ሲቪል ስራዎችን በጥራት መምራት።', 1),
(3, 'import-export-trade-specialist', 6, 'Import / Export Commercial Officer', 'የአስመጪ እና ላኪ ንግድ ባለሙያ', 'International Trade', 'ዓለም አቀፍ ንግድ', 'Full-Time', 'ሙሉ ጊዜ', 'Lideta, Addis Ababa', 'ልደታ፣ አዲስ አበባ', 'Coordinate technical machinery imports for tenders and agro-product export shipments (coffee, oilseeds, pulses) to global buyers.', 'ለጨረታ የሚመጡ ማሽነሪዎችን እና ወደ ውጭ የሚላኩ የግብርና ምርቶችን (ቡና፣ ሰሊጥ፣ ጥራጥሬ) ማስተባበር።', 1),
(4, 'investment-analyst-rezu', 3, 'Investment Analyst', 'የኢንቨስትመንት ተንታኝ', 'Investment & Strategy', 'ኢንቨስትመንት እና ስትራቴጂ', 'Full-Time', 'ሙሉ ጊዜ', 'Addis Ababa, Ethiopia', 'አዲስ አበባ፣ ኢትዮጵያ', 'Conduct market research, feasibility modeling, and due diligence for strategic ventures and real-asset investments.', 'ለስትራቴጂካዊ ኢንቨስትመንቶች የገበያ ጥናት እና የአዋጭነት ትንተና ማካሄድ።', 1);

INSERT INTO `career_vacancy_items` (`vacancy_id`, `item_type`, `text_en`, `text_am`, `sort_order`) VALUES
(1, 'responsibility', 'Supervise electromechanical equipment installation and piping networks.', 'የኤሌክትሮሜካኒካል መሳሪያዎች ተከላ እና የቱቦ ዝርጋታን መቆጣጠር።', 1),
(1, 'responsibility', 'Coordinate testing, commissioning, and operator training schedules.', 'ሙከራ፣ ኮሚሽኒንግ እና የኦፕሬተር ስልጠና ማስተባበር።', 2),
(1, 'qualification', 'BSc in Electrical, Mechanical, or Hydraulic Engineering.', 'በኤሌክትሪካል፣ ሜካኒካል ወይም ሀይድሮሊክ ምህንድስና ዲግሪ።', 1),
(1, 'qualification', 'Hands-on experience in water supply or wastewater treatment plants.', 'በውሃ አቅርቦት ወይም ፍሳሽ ማጣሪያ ጣቢያዎች የስራ ልምድ።', 2),
(2, 'responsibility', 'Verify construction drawings, material tests, and daily work progress.', 'የግንባታ ንድፎችን፣ የቁሳቁስ ሙከራን እና የእለት ስራን መከታተል።', 1),
(2, 'responsibility', 'Maintain site HSE compliance and machinery coordination.', 'የስራ ቦታ ደህንነት እና የማሽነሪ ቅንጅትን መጠበቅ።', 2),
(2, 'qualification', 'BSc in Civil Engineering or Construction Technology Management.', 'በሲቪል ምህንድስና ወይም ኮንስትራክሽን ቴክኖሎጂ ዲግሪ።', 1),
(2, 'qualification', 'Experience in building or water works contracting.', 'በህንጻ ወይም በውሃ ስራዎች ኮንትራክቲንግ ልምድ።', 2),
(3, 'responsibility', 'Manage international vendor inquiries, L/C documentation, and freight.', 'ከዓለም አቀፍ አቅራቢዎች፣ L/C ሰነዶች እና ጭነት ጋር መስራት።', 1),
(3, 'responsibility', 'Support export shipments to USA, Europe, Turkey, Dubai & Saudi Arabia.', 'ወደ አሜሪካ፣ አውሮፓ፣ ቱርክ፣ ዱባይ እና ሳዑዲ አረቢያ የሚላኩ ምርቶችን መደገፍ።', 2),
(3, 'qualification', 'Degree in Supply Chain, Economics, Management, or International Business.', 'በሎጅስቲክስ፣ ኢኮኖሚክስ፣ ማኔጅመንት ወይም ዓለም አቀፍ ንግድ ዲግሪ።', 1),
(4, 'responsibility', 'Prepare financial models and executive investment briefings.', 'የፋይናንስ ሞዴሎችን እና የስራ አመራር ማብራሪያዎችን ማዘጋጀት።', 1),
(4, 'qualification', 'Degree in Finance, Accounting, Economics, or quantitative discipline.', 'በፋይናንስ፣ አካውንቲንግ ወይም ኢኮኖሚክስ ዲግሪ።', 1);

SET FOREIGN_KEY_CHECKS = 1;
-- ============================================================================
-- END OF IMPORT SCRIPT
-- ============================================================================
