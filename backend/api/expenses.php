<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle GET request
if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Extract user_id from token (simplified for demo)
    $user_id = 1; // In production, extract from token
    
    // Get filters if provided
    $category = isset($_GET['category']) ? $conn->real_escape_string($_GET['category']) : '';
    $start_date = isset($_GET['start_date']) ? $conn->real_escape_string($_GET['start_date']) : '';
    $end_date = isset($_GET['end_date']) ? $conn->real_escape_string($_GET['end_date']) : '';
    $search = isset($_GET['search']) ? $conn->real_escape_string($_GET['search']) : '';
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    
    // Build query
    $query = "SELECT * FROM expenses WHERE user_id = $user_id";
    
    if ($id > 0) {
        $query .= " AND id = $id";
    }
    
    if (!empty($category)) {
        $query .= " AND category = '$category'";
    }
    
    if (!empty($start_date)) {
        $query .= " AND expense_date >= '$start_date'";
    }
    
    if (!empty($end_date)) {
        $query .= " AND expense_date <= '$end_date'";
    }
    
    if (!empty($search)) {
        $query .= " AND (description LIKE '%$search%' OR category LIKE '%$search%')";
    }
    
    $query .= " ORDER BY expense_date DESC";
    
    $result = $conn->query($query);
    
    if ($result) {
        $expenses = [];
        while ($row = $result->fetch_assoc()) {
            $expenses[] = $row;
        }
        
        if ($id > 0 && count($expenses) > 0) {
            sendSuccess('Expense retrieved successfully', $expenses[0], 200);
        } else {
            sendSuccess('Expenses retrieved successfully', $expenses, 200);
        }
    } else {
        sendError('Error retrieving expenses: ' . $conn->error, 500);
    }
} else {
    sendError('Invalid request method', 405);
}
?>
