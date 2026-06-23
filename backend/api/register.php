<?php
// Register endpoint
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/Database.php';
require_once '../config/Utils.php';

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed', 405);
    exit();
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

// Validate required fields
if (!isset($input['fullname']) || !isset($input['username']) || !isset($input['email']) || !isset($input['password'])) {
    sendError('Missing required fields: fullname, username, email, password', 400);
    exit();
}

$fullname = trim($input['fullname']);
$username = trim($input['username']);
$email = trim($input['email']);
$password = $input['password'];

// Validate input
if (empty($fullname) || empty($username) || empty($email) || empty($password)) {
    sendError('All fields are required', 400);
    exit();
}

if (strlen($username) < 3) {
    sendError('Username must be at least 3 characters', 400);
    exit();
}

if (strlen($password) < 6) {
    sendError('Password must be at least 6 characters', 400);
    exit();
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendError('Invalid email format', 400);
    exit();
}

// Check if username already exists
$checkQuery = "SELECT id FROM users WHERE username = '$username' LIMIT 1";
$result = $GLOBALS['conn']->query($checkQuery);

if ($result && $result->num_rows > 0) {
    sendError('Username already exists', 409);
    exit();
}

// Check if email already exists
$checkEmailQuery = "SELECT id FROM users WHERE email = '$email' LIMIT 1";
$result = $GLOBALS['conn']->query($checkEmailQuery);

if ($result && $result->num_rows > 0) {
    sendError('Email already registered', 409);
    exit();
}

// Hash password
$hashedPassword = hashPassword($password);

// Insert new user
$insertQuery = "INSERT INTO users (fullname, username, email, password, created_at, updated_at) 
                VALUES ('$fullname', '$username', '$email', '$hashedPassword', NOW(), NOW())";

if ($GLOBALS['conn']->query($insertQuery) === TRUE) {
    $userId = $GLOBALS['conn']->insert_id;
    
    // Get the new user
    $selectQuery = "SELECT id, username, fullname, email FROM users WHERE id = $userId";
    $result = $GLOBALS['conn']->query($selectQuery);
    
    if ($result && $result->num_rows > 0) {
        $user = $result->fetch_assoc();
        $token = generateToken($userId);
        
        sendSuccess('User registered successfully', [
            'user' => [
                'id' => (int)$user['id'],
                'username' => $user['username'],
                'fullname' => $user['fullname']
            ],
            'token' => $token
        ], 201);
    } else {
        sendError('User created but could not be retrieved', 500);
    }
} else {
    sendError('Registration failed: ' . $GLOBALS['conn']->error, 500);
}

$GLOBALS['conn']->close();
?>
