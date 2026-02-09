<?php
/**
 * Simple HomeMine Lead Handler
 * Compatible with GoDaddy hosting
 */

error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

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

// Get form data
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data || empty($data['email']) || empty($data['firstName']) || empty($data['lastName']) || empty($data['phone'])) {
    http_response_code(400);
    echo json_encode(array('success' => false, 'error' => 'Missing required fields'));
    exit();
}

// Email configuration - GMAIL (CONFIRMED WORKING)
$to_email = 'chris@homemine.com';
$from_email = 'homemineinfo@gmail.com';  // Changed to working Gmail
$from_name = 'HomeMine Real Estate';
$reply_to = $data['email'];

$subject = 'New HomeMine Lead: ' . $data['firstName'] . ' ' . $data['lastName'];

$leadType = 'NEW LEAD';
if (isset($data['buyOrSell'])) {
    $leadType = ($data['buyOrSell'] === 'buy') ? 'BUYER LEAD' : 'SELLER LEAD';
}

// Build simple HTML email
$html = '<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{font-family:Arial,sans-serif;line-height:1.6;color:#333;background:#f4f4f4;margin:0;padding:20px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:10px;padding:30px}
.header{background:#2563eb;color:white;padding:20px;text-align:center;border-radius:10px;margin-bottom:20px}
.badge{background:#10b981;color:white;padding:5px 15px;border-radius:15px;font-size:12px;font-weight:bold}
.info{margin:10px 0;padding:10px;background:#f9f9f9;border-radius:5px}
.label{font-weight:bold;color:#333}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>🏠 HomeMine Real Estate</h1>
<p>New Lead Submission</p>
<span class="badge">' . htmlspecialchars($leadType) . '</span>
</div>

<div class="info"><span class="label">Name:</span> ' . htmlspecialchars($data['firstName']) . ' ' . htmlspecialchars($data['lastName']) . '</div>
<div class="info"><span class="label">Email:</span> <a href="mailto:' . htmlspecialchars($data['email']) . '">' . htmlspecialchars($data['email']) . '</a></div>
<div class="info"><span class="label">Phone:</span> <a href="tel:' . htmlspecialchars($data['phone']) . '">' . htmlspecialchars($data['phone']) . '</a></div>';

if (!empty($data['address'])) {
    $html .= '<div class="info"><span class="label">Address:</span> ' . htmlspecialchars($data['address']) . '</div>';
}

if (!empty($data['buyOrSell'])) {
    $html .= '<div class="info"><span class="label">Looking to:</span> <strong>' . strtoupper(htmlspecialchars($data['buyOrSell'])) . '</strong></div>';
}

if (!empty($data['propertyType'])) {
    $html .= '<div class="info"><span class="label">Property Type:</span> ' . htmlspecialchars($data['propertyType']) . '</div>';
}

if (!empty($data['timeline'])) {
    $html .= '<div class="info"><span class="label">Timeline:</span> ' . htmlspecialchars($data['timeline']) . '</div>';
}

$html .= '<div style="margin-top:30px;padding:20px;background:#1f2937;color:white;text-align:center;border-radius:10px">
<p><strong>HomeMine Real Estate</strong></p>
<p>Submitted: ' . date('F j, Y g:i A') . '</p>
</div>
</div>
</body>
</html>';

// Email headers
$headers = array();
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/html; charset=UTF-8';
$headers[] = 'From: ' . $from_name . ' <' . $from_email . '>';
$headers[] = 'Reply-To: ' . $reply_to;
$headers[] = 'X-Mailer: PHP/' . phpversion();

// Send email using PHP mail() function
if (mail($to_email, $subject, $html, implode("\r\n", $headers))) {
    error_log("SUCCESS: Email sent to $to_email");
    http_response_code(200);
    echo json_encode(array('success' => true, 'message' => 'Lead submitted successfully'));
} else {
    error_log("ERROR: Failed to send email");
    http_response_code(500);
    echo json_encode(array('success' => false, 'error' => 'Failed to send email'));
}
?>
