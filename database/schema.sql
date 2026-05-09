CREATE DATABASE IF NOT EXISTS portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  technologies JSON NOT NULL,
  icon VARCHAR(100) DEFAULT 'fa-solid fa-folder',
  github_url VARCHAR(300) DEFAULT '',
  live_url VARCHAR(300) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (title, description, technologies, icon, github_url) VALUES
('Pharmacy Inventory Management System','Backend system for inventory and medicine management with stock tracking, expiry alerts, and role-based access control.','["Java","Spring Boot","REST API","MySQL"]','fa-solid fa-pills','https://github.com/Sangamithra2401/Pharmacy-inventory-management-system'),
('Elementum','Responsive UI/UX prototypes using Figma with modern layouts, clean visual hierarchy and user-focused interaction design.','["Figma","UI/UX","Prototyping"]','fa-solid fa-pencil-ruler','https://github.com/Sangamithra2401/elementum'),
('Mini Healthcare Support Web App','A responsive healthcare website providing health information, appointment details, and support resources.','["HTML5","CSS3","JavaScript"]','fa-solid fa-heart-pulse','https://github.com/Sangamithra2401/Mini-healthcare-support-web-app'),
('Calculator Application','Functional calculator with keyboard support, calculation history and a clean responsive design.','["HTML5","CSS3","JavaScript"]','fa-solid fa-calculator','https://github.com/Sangamithra2401/calculator'),
('Tic-Tac-Toe Game','Interactive two-player game with dynamic gameplay, win detection, score tracking, and smooth animations.','["HTML5","CSS3","JavaScript"]','fa-solid fa-gamepad','https://github.com/Sangamithra2401/Tic-Tac-Toe');

SELECT 'Database ready!' AS status;
