<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle POST request
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    $required_fields = ['category', 'amount', 'description', 'expense_date'];
    foreach ($required_fields as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            sendError("$field is required", 400);
        }
    }
    
    $user_id = 1; // In production, extract from token
    $category = $conn->real_escape_string($input['category']);
    $amount = floatval($input['amount']);
    $description = $conn->real_escape_string($input['description']);
    $expense_date = $conn->real_escape_string($input['expense_date']);
    
    // Validate amount
    if ($amount <= 0) {
        sendError('Amount must be greater than 0', 400);
    }
    
    // Validate date
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $expense_date)) {
        sendError('Invalid date format. Use YYYY-MM-DD', 400);
    }
    
    // Insert expense
    $query = "INSERT INTO expenses (user_id, category, amount, description, expense_date, created_at) 
              VALUES ($user_id, '$category', $amount, '$description', '$expense_date', NOW())";
    
    if ($conn->query($query) === TRUE) {
        $expense_id = $conn->insert_id;
        $newExpense = [
            'id' => $expense_id,
            'user_id' => $user_id,
            'category' => $category,
            'amount' => $amount,
            'description' => $description,
            'expense_date' => $expense_date,
            'created_at' => date('Y-m-d H:i:s')
        ];
        sendSuccess('Expense added successfully', $newExpense, 201);
    } else {
        sendError('Error adding expense: ' . $conn->error, 500);
    }
} else {
    sendError('Invalid request method', 405);
}
?>
