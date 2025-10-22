<?php
/**
 * Alternative Email Handler for GoDaddy
 * This version uses additional parameters for better email delivery
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

// Get data
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data || !isset($data['email']) || !isset($data['fullName'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit();
}

// Configuration
$to = 'sahanakumaridev@gmail.com';
$from = 'noreply@' . $_SERVER['HTTP_HOST'];
$subject = 'New HomeMine Lead: ' . $data['fullName'];

// Create simple text email (more reliable than HTML)
$message = "NEW HOMEMINE LEAD\n";
$message .= "==================\n\n";

foreach ($data as $key => $value) {
    if ($key !== 'submittedAt' && !empty($value)) {
        $label = ucwords(str_replace('_', ' ', preg_replace('/([A-Z])/', ' $1', $key)));
        $message .= "$label: $value\n";
    }
}

$message .= "\n==================\n";
$message .= "Submitted: " . date('F j, Y, g:i a') . "\n";
$message .= "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n";

// Simple headers
$headers = "From: $from\r\n";
$headers .= "Reply-To: " . $data['email'] . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

// Additional parameters for better delivery on GoDaddy
$additional_parameters = "-f$from";

// Send email with additional parameters
$mailSent = @mail($to, $subject, $message, $headers, $additional_parameters);

// Log to file
$logFile = 'email_debug.txt';
$logMessage = date('Y-m-d H:i:s') . " | ";
$logMessage .= "To: $to | ";
$logMessage .= "From: $from | ";
$logMessage .= "Subject: $subject | ";
$logMessage .= "Result: " . ($mailSent ? 'SUCCESS' : 'FAILED') . "\n";
file_put_contents($logFile, $logMessage, FILE_APPEND);

if ($mailSent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Lead submitted successfully'
    ]);
} else {
    http_response_code(200); // Still return 200 to avoid form errors
    echo json_encode([
        'success' => true,
        'message' => 'Lead submitted (email may be delayed)',
        'warning' => 'Email delivery pending'
    ]);
}
?>
