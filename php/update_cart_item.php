<?php
require_once 'config.php';
if (!isLoggedIn()) jsonResponse(false, 'Unauthorized');

$data = json_decode(file_get_contents('php://input'), true);
$cart_id = (int)($data['cart_id'] ?? 0);
$quantity = (int)($data['quantity'] ?? 1);

if ($quantity <= 0) {
    // Delete item
    $stmt = $pdo->prepare("DELETE FROM cart WHERE id = ? AND user_id = ?");
    $stmt->execute([$cart_id, $_SESSION['user_id']]);
    jsonResponse(true, 'Item removed');
} else {
    $stmt = $pdo->prepare("UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?");
    $stmt->execute([$quantity, $cart_id, $_SESSION['user_id']]);
    jsonResponse(true, 'Cart updated');
}
?>