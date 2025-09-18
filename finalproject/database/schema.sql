CREATE DATABASE IF NOT EXISTS ml_app;
USE ml_app;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE oceanforcasting (
    id INT AUTO_INCREMENT PRIMARY KEY,
    Sea_Surface_Temperature FLOAT,
    Atmospheric_Pressure FLOAT,
    Humidity FLOAT,
    Wind_Shear FLOAT,
    Vorticity FLOAT,
    Latitude FLOAT,
    Ocean_Depth FLOAT,
    Proximity_to_Coastline FLOAT,
    Pre_existing_Disturbance INT,
    predicted_result VARCHAR(20)  -- 🔄 Changed from FLOAT to VARCHAR(20)
);
