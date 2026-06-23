<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Handle login
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    if (!isset($input['username']) || !isset($input['password'])) {
        sendError('Username and password are required', 400);
    }
    
    $username = $conn->real_escape_string($input['username']);
    $password = $input['password'];
    
    // Query user
    $query = "SELECT id, username, fullname, password FROM users WHERE username = '$username'";
    $result = $conn->query($query);
    
    if ($result && $result->num_rows > 0) {
        $user = $result->fetch_assoc();
        
        // Verify password
        if (verifyPassword($password, $user['password'])) {
            // Generate token
            $token = generateToken($user['id']);
            
            // Update token in database (optional)
            $updateQuery = "UPDATE users SET last_login = NOW() WHERE id = {$user['id']}";
            $conn->query($updateQuery);
            
            $userData = [
                'id' => $user['id'],
                'username' => $user['username'],
                'fullname' => $user['fullname']
            ];
            
            sendSuccess('Login successful', [
                'user' => $userData,
                'token' => $token
            ], 200);
        } else {
            sendError('Invalid username or password', 401);
        }
    } else {
        sendError('Invalid username or password', 401);
    }
} else {
    sendError('Invalid request method', 405);
}
?>
