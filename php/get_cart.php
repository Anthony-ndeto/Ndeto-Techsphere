<?php
require_once 'config.php';
if (!isLoggedIn()) jsonResponse(false, 'Not authenticated');

$stmt = $pdo->prepare("SELECT cart.id, cart.product_id, cart.quantity, products.name, products.price, products.image 
                        FROM cart 
                        JOIN products ON cart.product_id = products.id 
                        WHERE cart.user_id = ?");
$stmt->execute([$_SESSION['user_id']]);
$cart = $stmt->fetchAll(PDO::FETCH_ASSOC);
jsonResponse(true, 'Cart retrieved', $cart);
?>