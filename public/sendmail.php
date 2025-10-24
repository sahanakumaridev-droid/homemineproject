<?php
/**
 * HomeMine Lead Submission Handler
 * Uses Microsoft 365 SMTP (GoDaddy Email)
 * 
 * CONFIGURATION:
 * Email: lead@homemine.com
 * Password: (your email password)
 */

require_once 'PHPMailer.php';

error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', dirname(__FILE__) . '/email_errors.log');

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

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data || empty($data['email']) || empty($data['fullName']) || empty($data['phone'])) {
    http_response_code(400);
    echo json_encode(array('success' => false, 'error' => 'Missing required fields'));
    exit();
}

// Load configuration from .env.local file
$env_file = dirname(__FILE__) . '/.env.local';
$env_config = array();

if (file_exists($env_file)) {
    $lines = file($env_file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        // Skip comments
        if (strpos(trim($line), '#') === 0) continue;
        
        // Parse KEY=VALUE
        $parts = explode('=', $line, 2);
        if (count($parts) === 2) {
            $key = trim($parts[0]);
            $value = trim($parts[1]);
            $env_config[$key] = $value;
        }
    }
}

// Microsoft 365 SMTP Configuration (from .env file)
$smtp_host = isset($env_config['SMTP_HOST']) ? $env_config['SMTP_HOST'] : 'smtp.office365.com';
$smtp_port = isset($env_config['SMTP_PORT']) ? $env_config['SMTP_PORT'] : 587;
$smtp_user = isset($env_config['SMTP_USER']) ? $env_config['SMTP_USER'] : 'lead@homemine.com';
$smtp_pass = isset($env_config['SMTP_PASS']) ? $env_config['SMTP_PASS'] : '';

// Email configuration (from .env file)
$to_email = isset($env_config['EMAIL_TO']) ? $env_config['EMAIL_TO'] : 'chris@homemine.com';
$from_email = isset($env_config['EMAIL_FROM']) ? $env_config['EMAIL_FROM'] : 'lead@homemine.com';
$from_name = isset($env_config['EMAIL_FROM_NAME']) ? $env_config['EMAIL_FROM_NAME'] : 'HomeMine Real Estate';
$reply_to = $data['email'];

$subject = 'New HomeMine Lead: ' . $data['fullName'];

$leadType = 'NEW LEAD';
if (isset($data['buyOrSell'])) {
    $leadType = ($data['buyOrSell'] === 'buy') ? 'BUYER LEAD' : 'SELLER LEAD';
}

// Build HTML email
$html = '<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{font-family:Arial,sans-serif;line-height:1.6;color:#333;background:#f4f4f4;margin:0;padding:20px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:10px;overflow:hidden;box-shadow:0 4px 6px rgba(0,0,0,0.1)}
.header{background:linear-gradient(135deg,#2563eb,#f97316);color:white;padding:30px;text-align:center}
.header h1{margin:0;font-size:24px}
.badge{display:inline-block;padding:6px 15px;background:#10b981;color:white;border-radius:20px;font-size:12px;font-weight:bold;margin-top:10px}
.content{padding:20px}
.info-table{width:100%;border-collapse:collapse;margin:15px 0}
.info-table tr{border-bottom:1px solid #e5e7eb}
.info-table td{padding:12px;vertical-align:top}
.info-table td:first-child{font-weight:bold;color:#1f2937;width:40%;background:#f9fafb}
.info-table td:last-child{color:#4b5563}
.footer{background:#1f2937;color:white;padding:20px;text-align:center;font-size:13px}
a{color:#2563eb;text-decoration:none}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>🏠 HomeMine Real Estate</h1>
<p>New Lead Submission</p>
<span class="badge">' . htmlspecialchars($leadType) . '</span>
</div>
<div class="content">
<table class="info-table">';

$fields = array(
    'address' => 'Property Address',
    'fullName' => 'Full Name',
    'email' => 'Email',
    'phone' => 'Phone',
    'zipCode' => 'ZIP Code',
    'buyOrSell' => 'Looking to',
    'propertyType' => 'Property Type',
    'priceRange' => 'Price Range',
    'timeline' => 'Timeline',
    'bedrooms' => 'Bedrooms',
    'bathrooms' => 'Bathrooms',
    'propertyCondition' => 'Property Condition',
    'searchStage' => 'Search Stage',
    'preapproved' => 'Pre-approved',
    'mortgageProfessional' => 'Wants Mortgage Pro'
);

foreach ($fields as $key => $label) {
    if (!empty($data[$key])) {
        $value = htmlspecialchars($data[$key]);
        if ($key === 'email') {
            $value = '<a href="mailto:' . $value . '">' . $value . '</a>';
        } elseif ($key === 'phone') {
            $value = '<a href="tel:' . $value . '">' . $value . '</a>';
        } elseif ($key === 'buyOrSell') {
            $value = '<strong>' . strtoupper($value) . '</strong>';
        }
        $html .= '<tr><td>' . $label . '</td><td>' . $value . '</td></tr>';
    }
}

$html .= '</table></div>
<div class="footer">
<p><strong>HomeMine Real Estate</strong></p>
<p>Submitted: ' . date('F j, Y g:i A') . '</p>
</div></div></body></html>';

// Send email using Microsoft 365 SMTP
try {
    $mailer = new SimpleSMTP($smtp_host, $smtp_port, $smtp_user, $smtp_pass);
    $mailer->setFrom($from_email, $from_name);
    $mailer->addAddress($to_email);
    $mailer->addReplyTo($reply_to);
    $mailer->setSubject($subject);
    $mailer->setBody($html);
    
    if ($mailer->send()) {
        error_log("SUCCESS: Email sent to $to_email via Microsoft 365");
        http_response_code(200);
        echo json_encode(array('success' => true, 'message' => 'Lead submitted successfully'));
    } else {
        throw new Exception('SMTP send failed');
    }
} catch (Exception $e) {
    error_log("ERROR: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(array('success' => false, 'error' => 'Failed to send email'));
}
?>
