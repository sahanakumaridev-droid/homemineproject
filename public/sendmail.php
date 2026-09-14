<?php
/**
 * Simple PHP mail() - Most reliable on GoDaddy
 * No SMTP, no external connections, just PHP's built-in mail()
 * Falls back to PHPMailer (localhost relay) if mail() returns false.
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// PHPMailer classes for the fallback path below.
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

// Error handling
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/php_errors.log');

// CORS headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

error_log("=== NEW REQUEST ===");
error_log("Method: " . $_SERVER['REQUEST_METHOD']);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

$rawInput = file_get_contents('php://input');
error_log("Raw input received: " . substr($rawInput, 0, 200));

$data = json_decode($rawInput, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    error_log("JSON decode error: " . json_last_error_msg());
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
    exit();
}

if (empty($data['lastName'])) {
    $data['lastName'] = '';
}

if (!$data || empty($data['email']) || empty($data['firstName']) || empty($data['phone'])) {
    error_log("Missing required fields");
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit();
}

try {
    error_log("Starting email send...");
    
    // Determine lead type
    $leadType = 'NEW LEAD';
    if (isset($data['buyOrSell'])) {
        $leadType = ($data['buyOrSell'] === 'buy') ? 'BUYER LEAD' : 'SELLER LEAD';
    }
    
    // Recipients - send to all three addresses
    $to = 'homemineinfo@gmail.com, chrisjonesdre@gmail.com, chris@homemine.com';
    
    // Dynamic subject line based on form submission
    if (isset($data['buyOrSell']) && $data['buyOrSell'] === 'buy') {
        // Buyer inquiry
        $subject = 'Property Inquiry';
        if (!empty($data['address'])) {
            $subject .= ' - ' . $data['address'];
        }
        $subject .= ' from ' . $data['firstName'] . ' ' . $data['lastName'];
    } else {
        // Seller inquiry
        $subject = 'Home Valuation Request';
        if (!empty($data['address'])) {
            $subject .= ' - ' . $data['address'];
        }
        $subject .= ' from ' . $data['firstName'] . ' ' . $data['lastName'];
    }
    
    // Build premium professional real estate email
    $html = '<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; background: #f8f9fa; padding: 0; margin: 0; }
.email-wrapper { background: #f8f9fa; padding: 40px 20px; }
.email-container { max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
.header { background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); padding: 48px 40px; text-align: center; position: relative; }
.header::before { content: ""; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h100v100H0z\' fill=\'none\'/%3E%3Cpath d=\'M50 20L20 45h15v35h30V45h15z\' fill=\'%23ffffff\' opacity=\'0.05\'/%3E%3C/svg%3E") repeat; opacity: 0.1; }
.header-content { position: relative; z-index: 1; }
.logo-container { margin-bottom: 16px; }
.logo-svg { width: 64px; height: 64px; margin: 0 auto 12px; }
.logo { font-size: 32px; font-weight: 700; color: #ffffff; margin-bottom: 8px; letter-spacing: -0.5px; }
.header-subtitle { color: rgba(255,255,255,0.95); font-size: 16px; font-weight: 500; margin-bottom: 20px; }
.badge { display: inline-block; background: #10b981; color: #ffffff; padding: 8px 24px; border-radius: 24px; font-size: 14px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; box-shadow: 0 4px 12px rgba(16,185,129,0.3); }
.content { padding: 48px 40px; }
.section-title { font-size: 20px; font-weight: 700; color: #1e293b; margin-bottom: 24px; padding-bottom: 12px; border-bottom: 2px solid #e2e8f0; }
.info-grid { display: table; width: 100%; border-collapse: separate; border-spacing: 0 12px; }
.info-row { display: table-row; }
.info-label { display: table-cell; padding: 16px 20px; background: #f1f5f9; font-weight: 600; color: #475569; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; width: 35%; border-radius: 8px 0 0 8px; vertical-align: middle; }
.info-value { display: table-cell; padding: 16px 20px; background: #f8fafc; color: #1e293b; font-size: 15px; border-radius: 0 8px 8px 0; vertical-align: middle; }
.info-value a { color: #3b82f6; text-decoration: none; font-weight: 500; }
.info-value a:hover { text-decoration: underline; }
.info-value strong { color: #1e3a8a; font-weight: 700; }
.highlight-box { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 24px; border-radius: 12px; margin: 24px 0; border-left: 4px solid #f59e0b; }
.highlight-label { font-weight: 700; color: #92400e; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
.highlight-value { color: #78350f; font-size: 15px; line-height: 1.6; }
.divider { height: 1px; background: linear-gradient(90deg, transparent, #e2e8f0, transparent); margin: 32px 0; }
.footer { background: #1e293b; padding: 32px 40px; text-align: center; }
.footer-logo { font-size: 24px; font-weight: 700; color: #ffffff; margin-bottom: 12px; }
.footer-text { color: #94a3b8; font-size: 14px; line-height: 1.6; margin: 8px 0; }
.footer-meta { color: #64748b; font-size: 12px; margin-top: 16px; padding-top: 16px; border-top: 1px solid #334155; }
@media only screen and (max-width: 600px) {
  .email-wrapper { padding: 20px 10px; }
  .header { padding: 32px 24px; }
  .content { padding: 32px 24px; }
  .footer { padding: 24px 20px; }
  .info-label, .info-value { display: block; width: 100%; border-radius: 8px; }
  .info-label { margin-bottom: 4px; }
  .info-value { margin-bottom: 12px; }
}
</style>
</head>
<body>
<div class="email-wrapper">
<div class="email-container">
<div class="header">
<div class="header-content">
<div class="logo-container">
<svg class="logo-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M32 8L8 28h6v24h16V40h4v12h16V28h6L32 8z" fill="white" stroke="white" stroke-width="2" stroke-linejoin="round"/>
<rect x="24" y="44" width="6" height="8" fill="#3b82f6"/>
<rect x="38" y="36" width="6" height="6" fill="#3b82f6"/>
<rect x="20" y="36" width="6" height="6" fill="#3b82f6"/>
</svg>
</div>
<div class="logo">HomeMine</div>
<div class="header-subtitle">Real Estate Professionals</div>
<span class="badge">' . htmlspecialchars($leadType) . '</span>
</div>
</div>

<div class="content">
<div class="section-title">Client Information</div>
<div class="info-grid">
<div class="info-row">
<div class="info-label">Full Name</div>
<div class="info-value">' . htmlspecialchars($data['firstName']) . ' ' . htmlspecialchars($data['lastName']) . '</div>
</div>
<div class="info-row">
<div class="info-label">Email Address</div>
<div class="info-value"><a href="mailto:' . htmlspecialchars($data['email']) . '">' . htmlspecialchars($data['email']) . '</a></div>
</div>
<div class="info-row">
<div class="info-label">Phone Number</div>
<div class="info-value"><a href="tel:' . htmlspecialchars($data['phone']) . '">' . htmlspecialchars($data['phone']) . '</a></div>
</div>';

    if (!empty($data['address'])) {
        $html .= '<div class="info-row">
<div class="info-label">Property Address</div>
<div class="info-value">' . htmlspecialchars($data['address']) . '</div>
</div>';
    }
    
    $html .= '</div>';

    if (!empty($data['buyOrSell']) || !empty($data['propertyType']) || !empty($data['priceRange']) || !empty($data['timeline']) || !empty($data['preApproved'])) {
        $html .= '<div class="divider"></div>
<div class="section-title">Property Details</div>
<div class="info-grid">';
        
        if (!empty($data['buyOrSell'])) {
            $html .= '<div class="info-row">
<div class="info-label">Transaction Type</div>
<div class="info-value"><strong>' . strtoupper(htmlspecialchars($data['buyOrSell'])) . '</strong></div>
</div>';
        }
        
        if (!empty($data['propertyType'])) {
            $html .= '<div class="info-row">
<div class="info-label">Property Type</div>
<div class="info-value">' . htmlspecialchars($data['propertyType']) . '</div>
</div>';
        }
        
        if (!empty($data['priceRange'])) {
            $html .= '<div class="info-row">
<div class="info-label">Price Range</div>
<div class="info-value">' . htmlspecialchars($data['priceRange']) . '</div>
</div>';
        }
        
        if (!empty($data['timeline'])) {
            $html .= '<div class="info-row">
<div class="info-label">Timeline</div>
<div class="info-value">' . htmlspecialchars($data['timeline']) . '</div>
</div>';
        }
        
        if (!empty($data['preApproved'])) {
            $html .= '<div class="info-row">
<div class="info-label">Pre-Approved</div>
<div class="info-value">' . htmlspecialchars($data['preApproved']) . '</div>
</div>';
        }
        
        $html .= '</div>';
    }

    if (!empty($data['message'])) {
        $html .= '<div class="divider"></div>
<div class="highlight-box">
<div class="highlight-label">Additional Message</div>
<div class="highlight-value">' . nl2br(htmlspecialchars($data['message'])) . '</div>
</div>';
    }

    $html .= '</div>

<div class="footer">
<svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0 auto 12px;">
<path d="M32 8L8 28h6v24h16V40h4v12h16V28h6L32 8z" fill="white" stroke="white" stroke-width="2" stroke-linejoin="round"/>
<rect x="24" y="44" width="6" height="8" fill="#3b82f6"/>
<rect x="38" y="36" width="6" height="6" fill="#3b82f6"/>
<rect x="20" y="36" width="6" height="6" fill="#3b82f6"/>
</svg>
<div class="footer-logo">HomeMine</div>
<div class="footer-text">Professional Real Estate Services</div>
<div class="footer-text">homemine.com</div>
<div class="footer-meta">
Submitted: ' . date('F j, Y \a\t g:i A') . '<br>
Automated notification • Respond promptly for best results
</div>
</div>
</div>
</div>
</body>
</html>';

    // Email headers - Improved for better deliverability
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: HomeMine Real Estate <chris@homemine.com>\r\n";
    $headers .= "Reply-To: " . $data['firstName'] . " " . $data['lastName'] . " <" . $data['email'] . ">\r\n";
    $headers .= "Return-Path: chris@homemine.com\r\n";
    $headers .= "X-Mailer: HomeMine Lead System\r\n";
    $headers .= "X-Priority: 1\r\n";
    $headers .= "Importance: High\r\n";
    $headers .= "Message-ID: <" . md5(uniqid(time())) . "@homemine.com>\r\n";
    $headers .= "List-Unsubscribe: <mailto:unsubscribe@homemine.com>\r\n";
    
    error_log("Attempting to send email via PHP mail()...");
    error_log("From: chris@homemine.com");
    error_log("To: $to");
    error_log("Reply-To: " . $data['email']);
    
    $result = mail($to, $subject, $html, $headers);
    
    if ($result) {
        error_log("SUCCESS: PHP mail() returned true");
        error_log("Email sent to chris@homemine.com, homemineinfo@gmail.com, and chrisjonesdre@gmail.com");
        error_log("Lead from: " . $data['firstName'] . " " . $data['lastName']);
        
        http_response_code(200);
        echo json_encode([
            'success' => true, 
            'message' => 'Lead submitted successfully',
            'method' => 'PHP mail()',
            'recipients' => 'chris@homemine.com, homemineinfo@gmail.com, chrisjonesdre@gmail.com',
            'timestamp' => date('Y-m-d H:i:s')
        ]);
    } else {
        error_log("WARNING: PHP mail() returned false, trying PHPMailer...");
        
        // Fallback to PHPMailer with localhost relay
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = 'localhost';
        $mail->Port = 25;
        $mail->SMTPSecure = false;
        $mail->SMTPAuth = false;
        $mail->SMTPAutoTLS = false;
        $mail->Timeout = 30;
        
        $mail->setFrom('chris@homemine.com', 'HomeMine Real Estate');
        $mail->addAddress('homemineinfo@gmail.com');
        $mail->addAddress('chrisjonesdre@gmail.com');
        $mail->addAddress('chris@homemine.com');
        $mail->addReplyTo($data['email'], $data['firstName'] . ' ' . $data['lastName']);
        
        // Add headers to improve deliverability
        $mail->addCustomHeader('Return-Path', 'chris@homemine.com');
        $mail->addCustomHeader('X-Mailer', 'HomeMine Lead System');
        $mail->addCustomHeader('List-Unsubscribe', '<mailto:unsubscribe@homemine.com>');
        $mail->MessageID = '<' . md5(uniqid(time())) . '@homemine.com>';
        
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $html;
        
        if ($mail->send()) {
            error_log("SUCCESS: PHPMailer sent email");
            error_log("Email sent to chris@homemine.com, homemineinfo@gmail.com, and chrisjonesdre@gmail.com via PHPMailer");
            
            http_response_code(200);
            echo json_encode([
                'success' => true, 
                'message' => 'Lead submitted successfully',
                'method' => 'PHPMailer (fallback)',
                'recipients' => 'chris@homemine.com, homemineinfo@gmail.com, chrisjonesdre@gmail.com',
                'timestamp' => date('Y-m-d H:i:s')
            ]);
        } else {
            throw new Exception("Both PHP mail() and PHPMailer failed");
        }
    }
    
} catch (Exception $e) {
    error_log("ERROR: Failed to send email");
    error_log("Exception Message: " . $e->getMessage());
    
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'error' => 'Failed to send email',
        'exception' => $e->getMessage(),
        'timestamp' => date('Y-m-d H:i:s')
    ]);
}
?>
