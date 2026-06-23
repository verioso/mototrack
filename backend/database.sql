-- MotoTrack Database Schema
-- Create this database using phpMyAdmin or MySQL command line

CREATE DATABASE IF NOT EXISTS mototrack_db;
USE mototrack_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category VARCHAR(50) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    description TEXT,
    expense_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_date (user_id, expense_date),
    INDEX idx_category (category)
);

-- Insert demo user (password: password123)
INSERT INTO users (username, password, fullname, email) VALUES 
('demo', '$2y$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/eJK', 'Demo User', 'demo@mototrack.com');

-- Insert sample expenses
INSERT INTO expenses (user_id, category, amount, description, expense_date) VALUES 
(1, 'Fuel', 45.99, 'Fill up at Shell station', DATE_SUB(CURDATE(), INTERVAL 5 DAY)),
(1, 'Maintenance', 120.00, 'Oil change and filter replacement', DATE_SUB(CURDATE(), INTERVAL 10 DAY)),
(1, 'Insurance', 250.00, 'Monthly motorcycle insurance', DATE_SUB(CURDATE(), INTERVAL 15 DAY)),
(1, 'Accessories', 75.50, 'New LED mirrors', DATE_SUB(CURDATE(), INTERVAL 20 DAY)),
(1, 'Repairs', 300.00, 'Chain replacement and adjustment', DATE_SUB(CURDATE(), INTERVAL 25 DAY)),
(1, 'Fuel', 42.50, 'Gas station fill up', DATE_SUB(CURDATE(), INTERVAL 30 DAY)),
(1, 'Cleaning', 20.00, 'Bike wash and detailing', DATE_SUB(CURDATE(), INTERVAL 35 DAY)),
(1, 'Registration', 150.00, 'Annual registration renewal', DATE_SUB(CURDATE(), INTERVAL 40 DAY)),
(1, 'Fuel', 48.00, 'Premium fuel', DATE_SUB(CURDATE(), INTERVAL 3 DAY)),
(1, 'Maintenance', 85.00, 'Tire pressure check and air filter', DATE_SUB(CURDATE(), INTERVAL 8 DAY));
