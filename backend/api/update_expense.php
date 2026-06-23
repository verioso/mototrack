<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle PUT request
if ($_SERVER['REQUEST_METHOD'] == 'PUT') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    
    if ($id <= 0) {
        sendError('Expense ID is required', 400);
    }
    
    $input = json_decode(file_get_contents('php://input'), true);
    $user_id = 1; // In production, extract from token
    
    // Check if expense exists and belongs to user
    $checkQuery = "SELECT id FROM expenses WHERE id = $id AND user_id = $user_id";
    $checkResult = $conn->query($checkQuery);
    
    if (!$checkResult || $checkResult->num_rows == 0) {
        sendError('Expense not found', 404);
    }
    
    // Update fields if provided
    $updateFields = [];
    
    if (isset($input['category'])) {
        $category = $conn->real_escape_string($input['category']);
        $updateFields[] = "category = '$category'";
    }
    
    if (isset($input['amount'])) {
        $amount = floatval($input['amount']);
        if ($amount <= 0) {
            sendError('Amount must be greater than 0', 400);
        }
        $updateFields[] = "amount = $amount";
    }
    
    if (isset($input['description'])) {
        $description = $conn->real_escape_string($input['description']);
        $updateFields[] = "description = '$description'";
    }
    
    if (isset($input['expense_date'])) {
        $expense_date = $conn->real_escape_string($input['expense_date']);
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $expense_date)) {
            sendError('Invalid date format. Use YYYY-MM-DD', 400);
        }
        $updateFields[] = "expense_date = '$expense_date'";
    }
    
    if (empty($updateFields)) {
        sendError('No fields to update', 400);
    }
    
    // Update expense
    $updateQuery = "UPDATE expenses SET " . implode(", ", $updateFields) . " WHERE id = $id AND user_id = $user_id";
    
    if ($conn->query($updateQuery) === TRUE) {
        // Fetch updated expense
        $query = "SELECT * FROM expenses WHERE id = $id";
        $result = $conn->query($query);
        $updatedExpense = $result->fetch_assoc();
        
        sendSuccess('Expense updated successfully', $updatedExpense, 200);
    } else {
        sendError('Error updating expense: ' . $conn->error, 500);
    }
} else {
    sendError('Invalid request method', 405);
}
?>
