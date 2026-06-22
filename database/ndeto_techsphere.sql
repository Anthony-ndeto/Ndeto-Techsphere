-- Create database
CREATE DATABASE IF NOT EXISTS ndeto_techsphere;
USE ndeto_techsphere;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user','admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image VARCHAR(255),
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cart table
CREATE TABLE cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    UNIQUE KEY unique_cart_item (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    order_status ENUM('Pending','Processing','Shipped','Delivered','Cancelled') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Order items table
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Insert admin user (temporary password: Admin@123)
-- IMPORTANT: After importing, run PHP script to replace the hash with password_hash('Admin@123', PASSWORD_DEFAULT)
INSERT INTO users (fullname, email, password, role) VALUES
('Admin User', 'admin@ndeto.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');
-- The above hash is for "password" – you MUST replace it with the correct hash for "Admin@123"
-- Use: echo password_hash('Admin@123', PASSWORD_DEFAULT); and update the row.

-- Insert 14 sample products (electronics)
INSERT INTO products (name, description, price, stock, image, category) VALUES
('iPhone 15 Pro Max', '6.7" Super Retina XDR, A17 Pro chip, 48MP camera, titanium design', 1199.99, 20, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=200&fit=crop', 'smartphones'),
('Samsung Galaxy S24 Ultra', '200MP camera, S Pen, Snapdragon 8 Gen 3, 5000mAh battery', 1299.99, 15, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=200&fit=crop', 'smartphones'),
('MacBook Pro 14" M3', 'Apple M3 chip, 16GB RAM, 512GB SSD, Liquid Retina XDR', 1999.99, 10, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop', 'laptops'),
('Dell XPS 15', 'Intel Core i9, 32GB RAM, 1TB SSD, NVIDIA RTX 4070', 2499.99, 8, 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=200&fit=crop', 'laptops'),
('Sony WH-1000XM5', 'Industry-leading noise cancellation, 30hr battery, LDAC codec', 399.99, 35, 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300&h=200&fit=crop', 'audio'),
('AirPods Pro 2', 'Active Noise Cancellation, Spatial Audio, MagSafe charging', 249.99, 50, 'https://images.unsplash.com/photo-1600294037681-c80b4a3b0b19?w=300&h=200&fit=crop', 'audio'),
('Apple Watch Series 9', 'Always-On Retina display, ECG, blood oxygen, fitness tracking', 429.99, 25, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300&h=200&fit=crop', 'wearables'),
('Samsung Galaxy Watch 6', 'Sapphire crystal glass, body composition, sleep tracking', 329.99, 30, 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300&h=200&fit=crop', 'wearables'),
('iPad Pro 12.9"', 'M2 chip, Liquid Retina XDR, Apple Pencil hover', 1099.99, 12, 'https://images.unsplash.com/photo-1544244015-0df4b3ff6c6a?w=300&h=200&fit=crop', 'tablets'),
('Samsung Tab S9 Ultra', '14.6" Dynamic AMOLED, Snapdragon 8 Gen 2, S Pen included', 1199.99, 10, 'https://images.unsplash.com/photo-1589739900243-4b52cd9dd104?w=300&h=200&fit=crop', 'tablets'),
('PlayStation 5', 'Ultra-high speed SSD, 4K gaming, DualSense controller', 499.99, 18, 'https://images.unsplash.com/photo-1607853202273-797f1c6d38aa?w=300&h=200&fit=crop', 'gaming'),
('Xbox Series X', '12 teraflops, 1TB SSD, 4K/120fps', 499.99, 15, 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300&h=200&fit=crop', 'gaming'),
('LG C3 OLED 65"', '4K OLED evo, α9 Gen6 AI processor, Dolby Vision', 1699.99, 7, 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop', 'televisions'),
('Sony A80L 55"', 'OLED panel, Cognitive Processor XR, Acoustic Surface Audio', 1399.99, 9, 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=300&h=200&fit=crop', 'televisions'),
('Canon EOS R8', '24.2MP full-frame, 4K video, Dual Pixel AF', 1499.99, 5, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=200&fit=crop', 'cameras'),
('Sony Alpha 7 IV', '33MP full-frame, 4K 60p, real-time tracking', 2499.99, 4, 'https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=300&h=200&fit=crop', 'cameras'),
('Logitech MX Master 3S', 'Ultra-fast scrolling, 8K DPI, quiet clicks', 99.99, 40, 'https://images.unsplash.com/photo-1615663245857-ac93e2b1e4c0?w=300&h=200&fit=crop', 'accessories'),
('Razer BlackWidow V4', 'Mechanical gaming keyboard, RGB Chroma, magnetic wrist rest', 179.99, 25, 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&h=200&fit=crop', 'accessories');
-- Note: Total products inserted = 18 (more than required, but you can delete any as needed)