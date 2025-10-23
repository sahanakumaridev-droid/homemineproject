<?php
/**
 * HomeMine Lead Submission Handler with Gmail SMTP
 * Works on cPanel/GoDaddy shared hosting
 */

// Prevent duplicate execution
$lockFile = dirname(__FILE__) . '/submission.lock';
if (file_exists($lockFile) && (time() - filemtime($lockFile)) < 2) {
    http_response_code(200);
    echo json_encode(array('success' => true, 'message' => 'Already processed'));
    exit();
}
file_put_contents($lockFile, time());

// Error logging
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', dirname(__FILE__) . '/email_errors.log');

// Headers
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
    echo json_encode(array('success' => false, 'error' => 'Method not allowed'));
    exit();
}

// Get input
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Log
$logFile = dirname(__FILE__) . '/email_debug.log';
file_put_contents($logFile, "\n=== " . date('Y-m-d H:i:s') . " ===\n", FILE_APPEND);

if (!$data) {
    http_response_code(400);
    echo json_encode(array('success' => false, 'error' => 'Invalid JSON'));
    @unlink($lockFile);
    exit();
}

// Validate
if (empty($data['email']) || empty($data['fullName']) || empty($data['phone'])) {
    http_response_code(400);
    echo json_encode(array('success' => false, 'error' => 'Missing required fields'));
    @unlink($lockFile);
    exit();
}

// Gmail SMTP Configuration
$smtp_host = 'smtp.gmail.com';
$smtp_port = 587; // TLS port
$smtp_user = 'sahanakumaridev@gmail.com';
$smtp_pass = 'sgzgyddkohbetpdd'; // Gmail App Password
$to_email = 'sana@zeorbit.com';
$from_email = 'sahanakumaridev@gmail.com';
$from_name = 'HomeMine Real Estate';

// Helper function
function capitalizeValue($value) {
    if (empty($value)) return 'N/A';
    if ($value === 'asap') return 'ASAP';
    if (strpos($value, '-') !== false) {
        $parts = explode('-', strtolower($value));
        $capitalized = array_map('ucfirst', $parts);
        return implode('-', $capitalized);
    }
    return ucwords(strtolower($value));
}

// Lead type
$leadBadge = 'NEW LEAD';
if (isset($data['buyOrSell'])) {
    if ($data['buyOrSell'] === 'buy') {
        $leadBadge = 'BUYER LEAD';
    } else {
        $leadBadge = 'SELLER LEAD';
    }
}

// Build HTML
$html = '<!DOCTYPE html>
<html>
<head>
<style>
body{font-family:Arial,sans-serif;line-height:1.4;color:#333;background-color:#f4f4f4;margin:0;padding:10px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:8px;overflow:hidden;box-shadow:0 2px 4px rgba(0,0,0,0.1)}
.header{background:linear-gradient(135deg,#2563eb 0%,#f97316 100%);color:white;padding:20px;text-align:center}
.header h1{margin:0;font-size:22px;font-weight:bold}
.header p{margin:5px 0 0 0;font-size:14px;opacity:0.9}
.content{padding:15px}
.info-table{width:100%;border-collapse:collapse;border:1px solid #e5e7eb;font-size:14px}
.info-table tr{border-bottom:1px solid #e5e7eb}
.info-table tr:last-child{border-bottom:none}
.info-table td{padding:8px 10px;vertical-align:top}
.info-table td:first-child{font-weight:bold;color:#1f2937;width:35%;background:#f9fafb}
.info-table td:last-child{color:#4b5563;width:65%}
.footer{background:#1f2937;color:white;padding:15px;text-align:center;font-size:12px}
.footer p{margin:3px 0}
.badge{display:inline-block;padding:4px 12px;background:#10b981;color:white;border-radius:15px;font-size:11px;font-weight:bold;margin-top:5px}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>🏠 HomeMine Real Estate</h1>
<p>New Lead Submission</p>
<span class="badge">' . $leadBadge . '</span>
</div>
<div class="content">
<table class="info-table">';

// Add fields
if (!empty($data['address'])) {
    $html .= '<tr><td>Property Address</td><td><strong>' . htmlspecialchars($data['address']) . '</strong></td></tr>';
}
if (!empty($data['fullName'])) {
    $html .= '<tr><td>Full Name</td><td>' . capitalizeValue($data['fullName']) . '</td></tr>';
}
if (!empty($data['email'])) {
    $html .= '<tr><td>Email</td><td><a href="mailto:' . htmlspecialchars($data['email']) . '" style="color:#2563eb;text-decoration:none">' . htmlspecialchars($data['email']) . '</a></td></tr>';
}
if (!empty($data['phone'])) {
    $html .= '<tr><td>Phone Number</td><td><a href="tel:' . htmlspecialchars($data['phone']) . '" style="color:#2563eb;text-decoration:none">' . htmlspecialchars($data['phone']) . '</a></td></tr>';
}
if (!empty($data['zipCode'])) {
    $html .= '<tr><td>Zip Code</td><td>' . htmlspecialchars($data['zipCode']) . '</td></tr>';
}
if (!empty($data['buyOrSell'])) {
    $html .= '<tr><td>Looking to</td><td><strong>' . strtoupper($data['buyOrSell']) . '</strong></td></tr>';
}
if (!empty($data['propertyType'])) {
    $html .= '<tr><td>Property Type</td><td>' . capitalizeValue($data['propertyType']) . '</td></tr>';
}
if (!empty($data['priceRange'])) {
    $html .= '<tr><td>Price Range</td><td>' . capitalizeValue($data['priceRange']) . '</td></tr>';
}
if (!empty($data['timeline'])) {
    $html .= '<tr><td>Timeline</td><td>' . capitalizeValue($data['timeline']) . '</td></tr>';
}
if (!empty($data['searchStage'])) {
    $html .= '<tr><td>Current Stage</td><td>' . capitalizeValue($data['searchStage']) . '</td></tr>';
}
if (isset($data['buyOrSell']) && $data['buyOrSell'] === 'buy') {
    if (!empty($data['preapproved'])) {
        $html .= '<tr><td>Pre-approved/Pre-qualified?</td><td>' . capitalizeValue($data['preapproved']) . '</td></tr>';
    }
    if (!empty($data['mortgageProfessional'])) {
        $html .= '<tr><td>Wants Mortgage Professional?</td><td>' . capitalizeValue($data['mortgageProfessional']) . '</td></tr>';
    }
}

$html .= '</table></div>
<div class="footer">
<p style="margin:0"><strong>HomeMine Real Estate</strong></p>
<p style="margin:3px 0;opacity:0.8">Submitted: ' . date('M d, Y h:i A') . '</p>
</div>
</div>
</body>
</html>';

$subject = 'New HomeMine Lead: ' . $data['fullName'];

// Send via Gmail SMTP
file_put_contents($logFile, "Attempting Gmail SMTP connection...\n", FILE_APPEND);

try {
    // Connect to Gmail SMTP
    $socket = @fsockopen($smtp_host, $smtp_port, $errno, $errstr, 30);
    
    if (!$socket) {
        throw new Exception("Cannot connect to Gmail SMTP: $errstr ($errno)");
    }
    
    // Read greeting
    $response = fgets($socket, 515);
    file_put_contents($logFile, "Server: $response", FILE_APPEND);
    
    // Send EHLO
    fputs($socket, "EHLO " . gethostname() . "\r\n");
    $response = fgets($socket, 515);
    
    // Start TLS
    fputs($socket, "STARTTLS\r\n");
    $response = fgets($socket, 515);
    
    if (strpos($response, '220') === false) {
        throw new Exception("STARTTLS failed: $response");
    }
    
    // Enable TLS encryption
    if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
        throw new Exception("Failed to enable TLS encryption");
    }
    
    // Send EHLO again after TLS
    fputs($socket, "EHLO " . gethostname() . "\r\n");
    $response = fgets($socket, 515);
    
    // Authenticate
    fputs($socket, "AUTH LOGIN\r\n");
    fgets($socket, 515);
    
    fputs($socket, base64_encode($smtp_user) . "\r\n");
    fgets($socket, 515);
    
    fputs($socket, base64_encode($smtp_pass) . "\r\n");
    $auth_response = fgets($socket, 515);
    
    if (strpos($auth_response, '235') === false) {
        throw new Exception("Authentication failed: $auth_response");
    }
    
    file_put_contents($logFile, "Authentication successful\n", FILE_APPEND);
    
    // Send MAIL FROM
    fputs($socket, "MAIL FROM: <$from_email>\r\n");
    $response = fgets($socket, 515);
    
    // Send RCPT TO
    fputs($socket, "RCPT TO: <$to_email>\r\n");
    $response = fgets($socket, 515);
    
    // Send DATA
    fputs($socket, "DATA\r\n");
    $response = fgets($socket, 515);
    
    // Send email headers and body
    $email_data = "From: $from_name <$from_email>\r\n";
    $email_data .= "To: $to_email\r\n";
    $email_data .= "Reply-To: " . $data['email'] . "\r\n";
    $email_data .= "Subject: $subject\r\n";
    $email_data .= "MIME-Version: 1.0\r\n";
    $email_data .= "Content-Type: text/html; charset=UTF-8\r\n";
    $email_data .= "Message-ID: <" . uniqid() . "@homemine.com>\r\n";
    $email_data .= "\r\n";
    $email_data .= $html;
    $email_data .= "\r\n.\r\n";
    
    fputs($socket, $email_data);
    $response = fgets($socket, 515);
    
    // Quit
    fputs($socket, "QUIT\r\n");
    fclose($socket);
    
    file_put_contents($logFile, "SUCCESS: Email sent via Gmail SMTP\n", FILE_APPEND);
    @unlink($lockFile);
    
    http_response_code(200);
    echo json_encode(array(
        'success' => true,
        'message' => 'Lead submitted successfully'
    ));
    
} catch (Exception $e) {
    $error = $e->getMessage();
    file_put_contents($logFile, "ERROR: $error\n", FILE_APPEND);
    @unlink($lockFile);
    
    http_response_code(500);
    echo json_encode(array(
        'success' => false,
        'error' => 'Failed to send email',
        'details' => $error
    ));
}
?>
