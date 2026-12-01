CREATE DATABASE IF NOT EXISTS evolve_upvc
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE evolve_upvc;

CREATE TABLE IF NOT EXISTS enquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  project_type VARCHAR(100) NULL,
  location VARCHAR(100) NULL,
  message TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  notification_status ENUM('pending', 'sent', 'failed') NOT NULL DEFAULT 'pending',
  PRIMARY KEY (id),
  INDEX enquiries_created_at_idx (created_at)
) ENGINE=InnoDB
  DEFAULT CHARACTER SET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;
