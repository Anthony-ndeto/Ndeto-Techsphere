<?php
require_once 'config.php';
if (!isLoggedIn()) jsonResponse(false, 'Please login to checkout');

// Get cart items
$stmt = $pdo->prepare("SELECT cart.product_id, cart.quantity, products.price, products.stock 
                        FROM cart 
                        JOIN products ON cart.product_id = products.id 
                        WHERE cart.user_id = ?");
$stmt->execute([$_SESSION['user_id']]);
$cartItems = $stmt->fetchAll(PDO::FETCH_ASSOC);
if (empty($cartItems)) jsonResponse(false, 'Cart is empty');

$total = 0;
foreach ($cartItems as $item) {
    if ($item['quantity'] > $item['stock']) {
        jsonResponse(false, "Insufficient stock for product ID {$item['product_id']}");
    }
    $total += $item['price'] * $item['quantity'];
}

$pdo->beginTransaction();
try {
    // Insert order
    $stmt = $pdo->prepare("INSERT INTO orders (user_id, total_amount, order_status) VALUES (?, ?, 'Pending')");
    $stmt->execute([$_SESSION['user_id'], $total]);
    $order_id = $pdo->lastInsertId();

    // Insert order items and update stock
    foreach ($cartItems as $item) {
        $stmt = $pdo->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
        $stmt->execute([$order_id, $item['product_id'], $item['quantity'], $item['price']]);

        $stmt = $pdo->prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
        $stmt->execute([$item['quantity'], $item['product_id']]);
    }

    // Clear cart
    $stmt = $pdo->prepare("DELETE FROM cart WHERE user_id = ?");
    $stmt->execute([$_SESSION['user_id']]);

    $pdo->commit();
    jsonResponse(true, 'Order placed successfully', ['order_id' => $order_id]);
} catch (Exception $e) {
    $pdo->rollBack();
    jsonResponse(false, 'Order failed: ' . $e->getMessage());
}
?>