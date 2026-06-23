<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle DELETE request
if ($_SERVER['REQUEST_METHOD'] == 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    
    if ($id <= 0) {
        sendError('Expense ID is required', 400);
    }
    
    $user_id = 1; // In production, extract from token
    
    // Check if expense exists and belongs to user
    $checkQuery = "SELECT id FROM expenses WHERE id = $id AND user_id = $user_id";
    $checkResult = $conn->query($checkQuery);
    
    if (!$checkResult || $checkResult->num_rows == 0) {
        sendError('Expense not found', 404);
    }
    
    // Delete expense
    $deleteQuery = "DELETE FROM expenses WHERE id = $id AND user_id = $user_id";
    
    if ($conn->query($deleteQuery) === TRUE) {
        sendSuccess('Expense deleted successfully', null, 200);
    } else {
        sendError('Error deleting expense: ' . $conn->error, 500);
    }
} else {
    sendError('Invalid request method', 405);
}
?>
