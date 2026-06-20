-- VehicleRent Database Schema
-- Sprint I - Database Structure

-- USERS TABLE (Customers)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- OWNERS TABLE
CREATE TABLE owners (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- VEHICLES TABLE
CREATE TABLE vehicles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    owner_id INT,
    type ENUM('2-wheeler', '4-wheeler') NOT NULL,
    brand VARCHAR(50),
    model VARCHAR(50),
    vehicle_condition VARCHAR(50),
    mileage INT,
    features TEXT,
    available BOOLEAN DEFAULT TRUE,
    daily_rate DECIMAL(10,2),
    image_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES owners(id)
);

-- BOOKINGS TABLE
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    vehicle_id INT,
    start_date DATE,
    end_date DATE,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);

-- VEHICLE IMAGES TABLE (for multiple images per vehicle)
CREATE TABLE vehicle_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    vehicle_id INT,
    image_path VARCHAR(255),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);

-- Sample data for testing
INSERT INTO owners (username, password, email, phone) VALUES
('owner1', 'password123', 'owner1@example.com', '1234567890'),
('owner2', 'password123', 'owner2@example.com', '0987654321');

INSERT INTO users (username, password, email, phone) VALUES
('user1', 'password123', 'user1@example.com', '1111111111'),
('user2', 'password123', 'user2@example.com', '2222222222');

INSERT INTO vehicles (owner_id, type, brand, model, vehicle_condition, mileage, features, daily_rate, image_path) VALUES
(1, '2-wheeler', 'Honda', 'Activa', 'Good', 15000, 'Fuel efficient, Easy to ride', 300.00, 'images/activa.jpg'),
(1, '4-wheeler', 'Maruti', 'Swift', 'Excellent', 25000, 'AC, Power steering, Music system', 800.00, 'images/swift.jpg'),
(2, '2-wheeler', 'Bajaj', 'Pulsar', 'Good', 20000, 'Sporty, High performance', 400.00, 'images/pulsar.jpg'); 