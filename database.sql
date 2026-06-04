CREATE DATABASE IF NOT EXISTS office_db;

USE office_db;

CREATE TABLE IF NOT EXISTS office_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    datetime DATETIME,
    data JSON
);