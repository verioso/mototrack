<?php
require_once '../config/Database.php';
require_once '../config/Utils.php';

// Verify token
$token = verifyToken();

// Handle logout
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    sendSuccess('Logout successful', null, 200);
} else {
    sendError('Invalid request method', 405);
}
?>
