<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle GET request
if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $user_id = 1; // In production, extract from token
    
    $start_date = isset($_GET['start_date']) ? $conn->real_escape_string($_GET['start_date']) : date('Y-m-01');
    $end_date = isset($_GET['end_date']) ? $conn->real_escape_string($_GET['end_date']) : date('Y-m-t');
    
    // Get all expenses for the period
    $query = "SELECT * FROM expenses WHERE user_id = $user_id AND expense_date BETWEEN '$start_date' AND '$end_date' ORDER BY expense_date DESC";
    $result = $conn->query($query);
    
    $expenses = [];
    $totalExpenses = 0;
    $categoryTotals = [];
    $monthlyTotals = [];
    
    while ($row = $result->fetch_assoc()) {
        $expenses[] = $row;
        $totalExpenses += $row['amount'];
        
        // Category totals
        if (!isset($categoryTotals[$row['category']])) {
            $categoryTotals[$row['category']] = 0;
        }
        $categoryTotals[$row['category']] += $row['amount'];
        
        // Monthly totals
        $month = substr($row['expense_date'], 0, 7);
        if (!isset($monthlyTotals[$month])) {
            $monthlyTotals[$month] = ['total' => 0, 'count' => 0];
        }
        $monthlyTotals[$month]['total'] += $row['amount'];
        $monthlyTotals[$month]['count']++;
    }
    
    // Calculate category percentages
    $byCategory = [];
    foreach ($categoryTotals as $category => $amount) {
        $byCategory[] = [
            'category' => $category,
            'amount' => $amount,
            'percentage' => $totalExpenses > 0 ? round(($amount / $totalExpenses) * 100) : 0
        ];
    }
    
    // Format monthly data
    $monthly = [];
    foreach ($monthlyTotals as $month => $data) {
        $monthly[] = [
            'month' => date('F Y', strtotime($month . '-01')),
            'total' => $data['total'],
            'count' => $data['count']
        ];
    }
    
    // Calculate statistics
    $averageExpense = count($expenses) > 0 ? $totalExpenses / count($expenses) : 0;
    $highestExpense = max(array_column($expenses, 'amount') ?: [0]);
    $lowestExpense = count($expenses) > 0 ? min(array_column($expenses, 'amount')) : 0;
    
    $reportData = [
        'daily' => [],
        'byCategory' => $byCategory,
        'monthly' => $monthly,
        'totalExpenses' => $totalExpenses,
        'averageExpense' => round($averageExpense, 2),
        'highestExpense' => $highestExpense,
        'lowestExpense' => $lowestExpense
    ];
    
    sendSuccess('Reports retrieved successfully', $reportData, 200);
} else {
    sendError('Invalid request method', 405);
}
?>
