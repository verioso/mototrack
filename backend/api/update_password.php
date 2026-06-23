<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle POST request
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    if (!isset($input['old_password']) || !isset($input['new_password'])) {
        sendError('Old password and new password are required', 400);
    }
    
    $user_id = 1; // In production, extract from token
    $oldPassword = $input['old_password'];
    $newPassword = $input['new_password'];
    
    // Validate new password
    if (strlen($newPassword) < 6) {
        sendError('New password must be at least 6 characters', 400);
    }
    
    // Get current password hash
    $query = "SELECT password FROM users WHERE id = $user_id";
    $result = $conn->query($query);
    
    if ($result && $result->num_rows > 0) {
        $user = $result->fetch_assoc();
        
        // Verify old password
        if (verifyPassword($oldPassword, $user['password'])) {
            // Hash new password
            $newPasswordHash = hashPassword($newPassword);
            
            // Update password
            $updateQuery = "UPDATE users SET password = '$newPasswordHash' WHERE id = $user_id";
            
            if ($conn->query($updateQuery) === TRUE) {
                sendSuccess('Password updated successfully', null, 200);
            } else {
                sendError('Error updating password: ' . $conn->error, 500);
            }
        } else {
            sendError('Current password is incorrect', 401);
        }
    } else {
        sendError('User not found', 404);
    }
} else {
    sendError('Invalid request method', 405);
}
?>
