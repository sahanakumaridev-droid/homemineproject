<?php
// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Log file for debugging (optional - comment out in production)
$logFile = 'email_log.txt';

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

// Get JSON data from request body
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Log the received data
file_put_contents($logFile, date('Y-m-d H:i:s') . " - Received data: " . print_r($data, true) . "\n", FILE_APPEND);

// Validate required fields
if (!$data || !isset($data['email']) || !isset($data['fullName'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit();
}

// Email configuration - CHANGE THIS TO YOUR EMAIL
$to = 'sahanakumaridev@gmail.com';
$subject = 'New HomeMine Lead: ' . $data['fullName'];

// Helper function to capitalize values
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

// Add all form fields to the table - Show address prominently
foreach ($data as $key => $value) {
    if ($key === 'submittedAt') continue;
    
    // Make address label more prominent
    $label = ($key === 'address') ? 'Property Address' : ucwords(preg_replace('/([A-Z])/', ' $1', $key));
    $formattedValue = '';
    
    if ($key === 'email' && !empty($value)) {
        $formattedValue = '<a href="mailto:' . htmlspecialchars($value) . '" style="color: #2563eb; text-decoration: none;">' . htmlspecialchars($value) . '</a>';
    } elseif ($key === 'phone' && !empty($value)) {
        $formattedValue = '<a href="tel:' . htmlspecialchars($value) . '" style="color: #2563eb; text-decoration: none;">' . htmlspecialchars($value) . '</a>';
    } elseif ($key === 'zipCode' || $key === 'address') {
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

// Email headers - Improved for better delivery
$headers = array();
$headers[] = "MIME-Version: 1.0";
$headers[] = "Content-type: text/html; charset=UTF-8";
$headers[] = "From: HomeMine <noreply@" . $_SERVER['HTTP_HOST'] . ">";
$headers[] = "Reply-To: " . $data['email'];
$headers[] = "X-Mailer: PHP/" . phpversion();
$headers[] = "X-Priority: 1";

// Convert headers array to string
$headerString = implode("\r\n", $headers);

// Log email attempt
file_put_contents($logFile, date('Y-m-d H:i:s') . " - Attempting to send email to: $to\n", FILE_APPEND);
file_put_contents($logFile, date('Y-m-d H:i:s') . " - Subject: $subject\n", FILE_APPEND);
file_put_contents($logFile, date('Y-m-d H:i:s') . " - From: noreply@" . $_SERVER['HTTP_HOST'] . "\n", FILE_APPEND);

// Send email
$mailSent = mail($to, $subject, $emailHTML, $headerString);

// Log result
file_put_contents($logFile, date('Y-m-d H:i:s') . " - Mail function returned: " . ($mailSent ? 'TRUE' : 'FALSE') . "\n", FILE_APPEND);

// Also try sending a simple text version as backup
if ($mailSent) {
    // Create plain text version
    $textMessage = "New HomeMine Lead\n\n";
    foreach ($data as $key => $value) {
        if ($key !== 'submittedAt') {
            $label = ucwords(preg_replace('/([A-Z])/', ' $1', $key));
            $textMessage .= "$label: $value\n";
        }
    }
    $textMessage .= "\nSubmitted: " . date('M d, Y h:i A');
    
    // Send plain text backup
    $textHeaders = "From: noreply@" . $_SERVER['HTTP_HOST'] . "\r\n";
    $textHeaders .= "Reply-To: " . $data['email'] . "\r\n";
    mail($to, $subject . " (Text Version)", $textMessage, $textHeaders);
    
    file_put_contents($logFile, date('Y-m-d H:i:s') . " - Email sent successfully\n\n", FILE_APPEND);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Lead submitted successfully',
        'debug' => 'Check email_log.txt for details'
    ]);
} else {
    file_put_contents($logFile, date('Y-m-d H:i:s') . " - Email failed to send\n\n", FILE_APPEND);
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Failed to send email',
        'debug' => 'Check email_log.txt for details'
    ]);
}
?>
