<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') jsonResponse(false, 'Invalid request');

$data = json_decode(file_get_contents('php://input'), true);
$fullname = trim($data['fullname'] ?? '');
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

if (empty($fullname) || empty($email) || empty($password)) {
    jsonResponse(false, 'All fields are required');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(false, 'Invalid email format');
}
if (strlen($password) < 6) {
    jsonResponse(false, 'Password must be at least 6 characters');
}

// Check duplicate email
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    jsonResponse(false, 'Email already registered');
}

$hashed = password_hash($password, PASSWORD_DEFAULT);
$stmt = $pdo->prepare("INSERT INTO users (fullname, email, password, role) VALUES (?, ?, ?, 'user')");
if ($stmt->execute([$fullname, $email, $hashed])) {
    jsonResponse(true, 'Registration successful. Please login.');
} else {
    jsonResponse(false, 'Registration failed');
}
?>