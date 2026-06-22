<?php
require_once '../php/config.php';
if (!isAdmin()) { header('Location: /index.html'); exit; }
// Fetch stats
$totalUsers = $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
$totalProducts = $pdo->query("SELECT COUNT(*) FROM products")->fetchColumn();
$totalOrders = $pdo->query("SELECT COUNT(*) FROM orders")->fetchColumn();
$revenue = $pdo->query("SELECT SUM(total_amount) FROM orders WHERE order_status = 'Delivered'")->fetchColumn();
?>
<!DOCTYPE html>
<html>
<head><title>Admin Dashboard</title><link rel="stylesheet" href="../css/style.css"></head>
<body class="light-mode">
<div class="dashboard-container"><h2>Admin Dashboard</h2><div class="dashboard-grid">
    <div class="dashboard-card"><div class="dashboard-stat"><?= $totalUsers ?></div><div>Users</div></div>
    <div class="dashboard-card"><div class="dashboard-stat"><?= $totalProducts ?></div><div>Products</div></div>
    <div class="dashboard-card"><div class="dashboard-stat"><?= $totalOrders ?></div><div>Orders</div></div>
    <div class="dashboard-card"><div class="dashboard-stat">$<?= number_format($revenue,2) ?></div><div>Revenue</div></div>
</div><a href="products.php" class="btn-primary">Manage Products</a> <a href="orders.php" class="btn-primary">Manage Orders</a></div>
</body>
</html>