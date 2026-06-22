<?php
require_once 'config.php';
if (!isLoggedIn()) jsonResponse(false, 'Please login to add items to cart');

$data = json_decode(file_get_contents('php://input'), true);
$product_id = (int)($data['product_id'] ?? 0);
$quantity = (int)($data['quantity'] ?? 1);

if ($product_id <= 0 || $quantity <= 0) jsonResponse(false, 'Invalid product or quantity');

// Check product exists
$stmt = $pdo->prepare("SELECT id FROM products WHERE id = ?");
$stmt->execute([$product_id]);
if (!$stmt->fetch()) jsonResponse(false, 'Product not found');

// Insert or update cart
$stmt = $pdo->prepare("INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?) 
                        ON DUPLICATE KEY UPDATE quantity = quantity + ?");
if ($stmt->execute([$_SESSION['user_id'], $product_id, $quantity, $quantity])) {
    jsonResponse(true, 'Product added to cart');
} else {
    jsonResponse(false, 'Failed to add to cart');
}
?>