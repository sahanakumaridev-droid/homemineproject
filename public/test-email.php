<?php
/**
 * Email Test Script for GoDaddy
 * Visit this page in your browser to test email functionality
 */

// Configuration
$testEmail = 'sahanakumaridev@gmail.com'; // Change to your email
$from = 'noreply@' . $_SERVER['HTTP_HOST'];

echo "<h1>GoDaddy Email Test</h1>";
echo "<p>Testing email functionality on your server...</p>";

// Test 1: Check if mail function exists
echo "<h2>Test 1: PHP mail() function</h2>";
if (function_exists('mail')) {
    echo "✅ mail() function is available<br>";
} else {
    echo "❌ mail() function is NOT available<br>";
    exit;
}

// Test 2: Check PHP version
echo "<h2>Test 2: PHP Version</h2>";
echo "PHP Version: " . phpversion() . "<br>";

// Test 3: Send simple test email
echo "<h2>Test 3: Sending Test Email</h2>";
$subject = "Test Email from HomeMine - " . date('Y-m-d H:i:s');
$message = "This is a test email from your HomeMine website.\n\n";
$message .= "If you receive this, email is working!\n\n";
$message .= "Server: " . $_SERVER['HTTP_HOST'] . "\n";
$message .= "Time: " . date('F j, Y, g:i a') . "\n";
$message .= "IP: " . $_SERVER['REMOTE_ADDR'] . "\n";

$headers = "From: $from\r\n";
$headers .= "Reply-To: $from\r\n";

$result = mail($testEmail, $subject, $message, $headers);

if ($result) {
    echo "✅ mail() function returned TRUE<br>";
    echo "<p style='color: green;'><strong>Email sent successfully!</strong></p>";
    echo "<p>Check your inbox (and spam folder) at: <strong>$testEmail</strong></p>";
} else {
    echo "❌ mail() function returned FALSE<br>";
    echo "<p style='color: red;'><strong>Email failed to send</strong></p>";
}

// Test 4: Server information
echo "<h2>Test 4: Server Information</h2>";
echo "Server Software: " . $_SERVER['SERVER_SOFTWARE'] . "<br>";
echo "Server Name: " . $_SERVER['SERVER_NAME'] . "<br>";
echo "Document Root: " . $_SERVER['DOCUMENT_ROOT'] . "<br>";

// Test 5: Check sendmail path
echo "<h2>Test 5: Sendmail Configuration</h2>";
$sendmail_path = ini_get('sendmail_path');
if ($sendmail_path) {
    echo "Sendmail Path: " . $sendmail_path . "<br>";
} else {
    echo "Sendmail Path: Not configured<br>";
}

// Test 6: Try alternative method
echo "<h2>Test 6: Alternative Method</h2>";
$altHeaders = array(
    'From' => $from,
    'Reply-To' => $from,
    'X-Mailer' => 'PHP/' . phpversion()
);

$altResult = mail($testEmail, $subject . " (Alternative)", $message, implode("\r\n", array_map(function($k, $v) {
    return "$k: $v";
}, array_keys($altHeaders), $altHeaders)));

if ($altResult) {
    echo "✅ Alternative method returned TRUE<br>";
} else {
    echo "❌ Alternative method returned FALSE<br>";
}

echo "<hr>";
echo "<h2>Troubleshooting Tips:</h2>";
echo "<ul>";
echo "<li>Check your spam/junk folder</li>";
echo "<li>Wait 5-10 minutes for email to arrive</li>";
echo "<li>Contact GoDaddy support if emails don't arrive</li>";
echo "<li>Ask GoDaddy to check if mail() function is enabled</li>";
echo "<li>Ask GoDaddy to check email delivery logs</li>";
echo "<li>Verify your domain's email settings in cPanel</li>";
echo "</ul>";

echo "<p><a href='test-email.php'>Run Test Again</a></p>";
?>
