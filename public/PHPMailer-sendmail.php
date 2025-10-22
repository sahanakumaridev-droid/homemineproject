<?php
/**
 * Simple PHPMailer-style SMTP Email Sender
 * This doesn't require the PHPMailer library - it's a simplified version
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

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

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data || !isset($data['email']) || !isset($data['fullName'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit();
}

// ============================================
// CONFIGURATION - Update these values
// ============================================
$config = array(
    'smtp_host' => 'smtp.gmail.com',
    'smtp_port' => 587,
    'smtp_user' => 'sahanakumaridev@gmail.com',
    'smtp_pass' => 'sgzgyddkohbetpdd',
    'from_email' => 'sahanakumaridev@gmail.com',
    'from_name' => 'HomeMine Real Estate',
    'to_email' => 'sahanakumaridev@gmail.com',
    'reply_to' => '' // Will be set to customer email
);

// Helper function
function capitalizeValue($value) {
    if (empty($value)) return 'N/A';
    if ($value === 'asap') return 'ASAP';
    if (strpos($value, '-') !== false) {
        return implode('-', array_map('ucfirst', explode('-', strtolower($value))));
    }
    return ucwords(strtolower($value));
}

// Build email HTML
$emailHTML = '<!DOCTYPE html><html><head><style>
body{font-family:Arial,sans-serif;line-height:1.4;color:#333;background:#f4f4f4;margin:0;padding:10px}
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
</style></head><body><div class="container"><div class="header"><h1>🏠 HomeMine Real Estate</h1><p>New Lead Submission</p><span class="badge">NEW LEAD</span></div><div class="content"><table class="info-table">';

foreach ($data as $key => $value) {
    if ($key === 'submittedAt') continue;
    $label = ucwords(preg_replace('/([A-Z])/', ' $1', $key));
    $formattedValue = '';
    if ($key === 'email' && !empty($value)) {
        $formattedValue = '<a href="mailto:'.htmlspecialchars($value).'" style="color:#2563eb;text-decoration:none">'.htmlspecialchars($value).'</a>';
    } elseif ($key === 'phone' && !empty($value)) {
        $formattedValue = '<a href="tel:'.htmlspecialchars($value).'" style="color:#2563eb;text-decoration:none">'.htmlspecialchars($value).'</a>';
    } elseif ($key === 'zipCode') {
        $formattedValue = htmlspecialchars($value ?: 'N/A');
    } else {
        $formattedValue = capitalizeValue($value);
    }
    $emailHTML .= '<tr><td>'.htmlspecialchars($label).'</td><td>'.$formattedValue.'</td></tr>';
}

$emailHTML .= '</table></div><div class="footer"><p style="margin:0"><strong>HomeMine Real Estate</strong></p><p style="margin:3px 0;opacity:0.8">Submitted: '.date('M d, Y h:i A').'</p></div></div></body></html>';

$subject = 'New HomeMine Lead: ' . $data['fullName'];
$config['reply_to'] = $data['email'];

// Simple SMTP send function
function sendSMTPEmail($config, $subject, $body) {
    $smtpConnect = fsockopen($config['smtp_host'], $config['smtp_port'], $errno, $errstr, 30);
    
    if (!$smtpConnect) {
        return array('success' => false, 'error' => "Connection failed: $errstr ($errno)");
    }
    
    $response = fgets($smtpConnect, 515);
    
    // EHLO
    fputs($smtpConnect, "EHLO localhost\r\n");
    $response = fgets($smtpConnect, 515);
    
    // STARTTLS
    fputs($smtpConnect, "STARTTLS\r\n");
    $response = fgets($smtpConnect, 515);
    
    stream_socket_enable_crypto($smtpConnect, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
    
    // EHLO again
    fputs($smtpConnect, "EHLO localhost\r\n");
    $response = fgets($smtpConnect, 515);
    
    // AUTH LOGIN
    fputs($smtpConnect, "AUTH LOGIN\r\n");
    fgets($smtpConnect, 515);
    
    fputs($smtpConnect, base64_encode($config['smtp_user']) . "\r\n");
    fgets($smtpConnect, 515);
    
    fputs($smtpConnect, base64_encode($config['smtp_pass']) . "\r\n");
    $authResponse = fgets($smtpConnect, 515);
    
    if (strpos($authResponse, '235') === false) {
        fclose($smtpConnect);
        return array('success' => false, 'error' => 'Authentication failed');
    }
    
    // MAIL FROM
    fputs($smtpConnect, "MAIL FROM: <{$config['from_email']}>\r\n");
    fgets($smtpConnect, 515);
    
    // RCPT TO
    fputs($smtpConnect, "RCPT TO: <{$config['to_email']}>\r\n");
    fgets($smtpConnect, 515);
    
    // DATA
    fputs($smtpConnect, "DATA\r\n");
    fgets($smtpConnect, 515);
    
    // Headers and body
    $email_data = "From: {$config['from_name']} <{$config['from_email']}>\r\n";
    $email_data .= "To: <{$config['to_email']}>\r\n";
    $email_data .= "Reply-To: <{$config['reply_to']}>\r\n";
    $email_data .= "Subject: $subject\r\n";
    $email_data .= "MIME-Version: 1.0\r\n";
    $email_data .= "Content-Type: text/html; charset=UTF-8\r\n";
    $email_data .= "\r\n";
    $email_data .= $body;
    $email_data .= "\r\n.\r\n";
    
    fputs($smtpConnect, $email_data);
    $response = fgets($smtpConnect, 515);
    
    // QUIT
    fputs($smtpConnect, "QUIT\r\n");
    fclose($smtpConnect);
    
    return array('success' => true, 'message' => 'Email sent successfully');
}

// Send the email
$result = sendSMTPEmail($config, $subject, $emailHTML);

if ($result['success']) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Lead submitted successfully'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => $result['error']
    ]);
}
?>
