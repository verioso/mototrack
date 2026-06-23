<?php
// MotoTrack API Index
// Main API endpoint documentation

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

$api_info = [
    'name' => 'MotoTrack API',
    'version' => '1.0.0',
    'description' => 'Motorcycle Expense Tracking API',
    'base_url' => $_SERVER['HTTP_HOST'] . dirname($_SERVER['REQUEST_URI']),
    'endpoints' => [
        [
            'method' => 'POST',
            'path' => '/login.php',
            'description' => 'User authentication',
            'requires_auth' => false,
            'parameters' => [
                'username' => 'string (required)',
                'password' => 'string (required)'
            ]
        ],
        [
            'method' => 'POST',
            'path' => '/logout.php',
            'description' => 'User logout',
            'requires_auth' => true,
            'parameters' => []
        ],
        [
            'method' => 'GET',
            'path' => '/expenses.php',
            'description' => 'Get expenses with optional filters',
            'requires_auth' => true,
            'parameters' => [
                'id' => 'integer (optional)',
                'category' => 'string (optional)',
                'start_date' => 'date YYYY-MM-DD (optional)',
                'end_date' => 'date YYYY-MM-DD (optional)',
                'search' => 'string (optional)'
            ]
        ],
        [
            'method' => 'POST',
            'path' => '/add_expense.php',
            'description' => 'Add new expense',
            'requires_auth' => true,
            'parameters' => [
                'category' => 'string (required)',
                'amount' => 'float (required)',
                'description' => 'string (required)',
                'expense_date' => 'date YYYY-MM-DD (required)'
            ]
        ],
        [
            'method' => 'PUT',
            'path' => '/update_expense.php?id=ID',
            'description' => 'Update expense',
            'requires_auth' => true,
            'parameters' => [
                'category' => 'string (optional)',
                'amount' => 'float (optional)',
                'description' => 'string (optional)',
                'expense_date' => 'date YYYY-MM-DD (optional)'
            ]
        ],
        [
            'method' => 'DELETE',
            'path' => '/delete_expense.php?id=ID',
            'description' => 'Delete expense',
            'requires_auth' => true,
            'parameters' => []
        ],
        [
            'method' => 'GET',
            'path' => '/reports.php',
            'description' => 'Get expense reports and analytics',
            'requires_auth' => true,
            'parameters' => [
                'start_date' => 'date YYYY-MM-DD (optional)',
                'end_date' => 'date YYYY-MM-DD (optional)'
            ]
        ],
        [
            'method' => 'POST',
            'path' => '/update_password.php',
            'description' => 'Update user password',
            'requires_auth' => true,
            'parameters' => [
                'old_password' => 'string (required)',
                'new_password' => 'string (required)'
            ]
        ]
    ],
    'categories' => [
        'Fuel',
        'Maintenance',
        'Repairs',
        'Insurance',
        'Registration',
        'Accessories',
        'Cleaning',
        'Parking',
        'Toll',
        'Other'
    ],
    'response_format' => [
        'success' => 'boolean',
        'message' => 'string',
        'data' => 'object|array|null'
    ],
    'status_codes' => [
        200 => 'OK - Request successful',
        201 => 'Created - Resource created successfully',
        400 => 'Bad Request - Invalid parameters',
        401 => 'Unauthorized - Authentication required or invalid token',
        404 => 'Not Found - Resource not found',
        405 => 'Method Not Allowed - Invalid request method',
        500 => 'Internal Server Error - Server error'
    ]
];

echo json_encode($api_info, JSON_PRETTY_PRINT);
?>
