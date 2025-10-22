<?php
/**
 * Email Handler using Gmail SMTP
 * This uses your Gmail credentials from .env.local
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

// Gmail SMTP Configuration
$smtp_host = 'smtp.gmail.com';
$smtp_port = 587;
$smtp_username = 'sahanakumaridev@gmail.com';
$smtp_password = 'sgzgyddkohbetpdd'; // Your Gmail App Password
$to_email = 'sahanakumaridev@gmail.com';

// Helper function
function capitalizeValue($value) {
    if (empty($value)) return 'N/A';
    if ($value === 'asap') return 'ASAP';
    if (strpos($value, '-') !== false) {
        return implode('-', array_map('ucfirst', explode('-', strtolower($value))));
    }
    return ucwords(strtolower($value));
}

// Create HTML email
$emailHTML = '
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.4; color: #333; background-color: #f4f4f4; margin: 0; padding: 10px; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .header { background: linear-gradient(135deg, #2563eb 0%, #f97316 100%); color: white; padding: 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 22px; font-weight: bold; }
    .header p { margin: 5px 0 0 0; font-size: 14px; opacity: 0.9; }
    .content { padding: 15px; }
    .info-table { width: 100%; border-collapse: collapse; border: 1px solid #e5e7eb; font-size: 14px; }
    .info-table tr { border-bottom: 1px solid #e5e7eb; }
    .info-table tr:last-child { border-bottom: none; }
    .info-table td { padding: 8px 10px; vertical-align: top; }
    .info-table td:first-child { font-weight: bold; color: #1f2937; width: 35%; background: #f9fafb; }
    .info-table td:last-child { color: #4b5563; width: 65%; }
    .footer { background: #1f2937; color: white; padding: 15px; text-align: center; font-size: 12px; }
    .footer p { margin: 3px 0; }
    .badge { display: inline-block; padding: 4px 12px; background: #10b981; color: white; border-radius: 15px; font-size: 11px; font-weight: bold; margin-top: 5px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏠 HomeMine Real Estate</h1>
      <p>New Lead Submission</p>
      <span class="badge">NEW LEAD</span>
    </div>
    
    <div class="content">
      <table class="info-table">';

foreach ($data as $key => $value) {
    if ($key === 'submittedAt') continue;
    
    $label = ucwords(preg_replace('/([A-Z])/', ' $1', $key));
    $formattedValue = '';
    
    if ($key === 'email' && !empty($value)) {
        $formattedValue = '<a href="mailto:' . htmlspecialchars($value) . '" style="color: #2563eb; text-decoration: none;">' . htmlspecialchars($value) . '</a>';
    } elseif ($key === 'phone' && !empty($value)) {
        $formattedValue = '<a href="tel:' . htmlspecialchars($value) . '" style="color: #2563eb; text-decoration: none;">' . htmlspecialchars($value) . '</a>';
    } elseif ($key === 'zipCode') {
        $formattedValue = htmlspecialchars($value ?: 'N/A');
    } else {
        $formattedValue = capitalizeValue($value);
    }
    
    $emailHTML .= '
        <tr>
          <td>' . htmlspecialchars($label) . '</td>
          <td>' . $formattedValue . '</td>
        </tr>';
}

$emailHTML .= '
      </table>
    </div>
    
    <div class="footer">
      <p style="margin: 0;"><strong>HomeMine Real Estate</strong></p>
      <p style="margin: 3px 0; opacity: 0.8;">Submitted: ' . date('M d, Y h:i A') . '</p>
    </div>
  </div>
</body>
</html>';

$subject = 'New HomeMine Lead: ' . $data['fullName'];

// Prepare email headers for SMTP
$boundary = md5(time());

$headers = "From: HomeMine <$smtp_username>\r\n";
$headers .= "Reply-To: " . $data['email'] . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";

// Try to send via SMTP using fsockopen
try {
    $socket = fsockopen($smtp_host, $smtp_port, $errno, $errstr, 30);
    
    if (!$socket) {
        throw new Exception("Could not connect to SMTP server: $errstr ($errno)");
    }
    
    // Read server response
    $response = fgets($socket, 515);
    
    // Send EHLO
    fputs($socket, "EHLO " . $_SERVER['HTTP_HOST'] . "\r\n");
    $response = fgets($socket, 515);
    
    // Start TLS
    fputs($socket, "STARTTLS\r\n");
    $response = fgets($socket, 515);
    
    // Enable crypto
    stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
    
    // Send EHLO again after TLS
    fputs($socket, "EHLO " . $_SERVER['HTTP_HOST'] . "\r\n");
    $response = fgets($socket, 515);
    
    // Authenticate
    fputs($socket, "AUTH LOGIN\r\n");
    $response = fgets($socket, 515);
    
    fputs($socket, base64_encode($smtp_username) . "\r\n");
    $response = fgets($socket, 515);
    
    fputs($socket, base64_encode($smtp_password) . "\r\n");
    $response = fgets($socket, 515);
    
    if (strpos($response, '235') === false) {
        throw new Exception("SMTP Authentication failed");
    }
    
    // Send email
    fputs($socket, "MAIL FROM: <$smtp_username>\r\n");
    $response = fgets($socket, 515);
    
    fputs($socket, "RCPT TO: <$to_email>\r\n");
    $response = fgets($socket, 515);
    
    fputs($socket, "DATA\r\n");
    $response = fgets($socket, 515);
    
    // Send headers and body
    fputs($socket, "Subject: $subject\r\n");
    fputs($socket, $headers);
    fputs($socket, "\r\n");
    fputs($socket, $emailHTML);
    fputs($socket, "\r\n.\r\n");
    $response = fgets($socket, 515);
    
    // Quit
    fputs($socket, "QUIT\r\n");
    fclose($socket);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Lead submitted successfully'
    ]);
    
} catch (Exception $e) {
    // Fallback to basic mail() if SMTP fails
    $fallbackHeaders = "From: $smtp_username\r\n";
    $fallbackHeaders .= "Reply-To: " . $data['email'] . "\r\n";
    $fallbackHeaders .= "MIME-Version: 1.0\r\n";
    $fallbackHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    $mailSent = mail($to_email, $subject, $emailHTML, $fallbackHeaders);
    
    if ($mailSent) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Lead submitted successfully (fallback method)'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Failed to send email: ' . $e->getMessage()
        ]);
    }
}
?>
