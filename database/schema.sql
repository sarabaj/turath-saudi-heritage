-- Turath Saudi Heritage database schema
-- Create the database first, then import this file.

CREATE DATABASE IF NOT EXISTS `turath_project`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_general_ci;

USE `turath_project`;

CREATE TABLE IF NOT EXISTS `contacts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `gender` VARCHAR(10) DEFAULT NULL,
  `mobile_number` VARCHAR(20) NOT NULL,
  `date_of_birth` DATE DEFAULT NULL,
  `email` VARCHAR(255) NOT NULL,
  `preferred_language` VARCHAR(50) DEFAULT NULL,
  `message` TEXT NOT NULL,
  `contact_date` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `new_reservations` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `trip` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `transaction` VARCHAR(10) NOT NULL,
  `notes` TEXT DEFAULT NULL,
  `reservation_date` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
