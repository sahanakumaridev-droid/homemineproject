<?php
/**
 * Test script for sendmail.php
 * This will simulate a form submission to test email functionality
 */

echo "<h1>Testing HomeMine Email System</h1>";
echo "<p>Testing sendmail.php with sample data...</p>";

// Sample form data (like what the form would send)
$test_data = array(
    'firstName' => 'John',
    'lastName' => 'Doe',
    'email' => 'john.doe@example.com',
    'phone' => '555-123-4567',
    'address' => '123 Main Street, Anytown, CA 90210',
    'buyOrSell' => 'sell',
    'propertyType' => 'single-family',
    'timeline' => 'within-3-months',
    'agreeToTerms' => true
);

// Convert to JSON (like the form does)
$json_data = json_encode($test_data);

echo "<h2>Test Data:</h2>";
echo "<pre>" . print_r($test_data, true) . "</pre>";

// Test the sendmail.php by making a POST request
$url = 'http://' . $_SERVER['HTTP_HOST'] . dirname($_SERVER['REQUEST_URI']) . '/sendmail.php';

$options = array(
    'http' => array(
        'header'  => "Content-type: application/json\r\n",
        'method'  => 'POST',
        'content' => $json_data
    )
);

$context = stream_context_create($options);

echo "<h2>Sending test email...</h2>";
echo "<p>URL: $url</p>";

$result = file_get_contents($url, false, $context);

if ($result === FALSE) {
    echo "<div style='color: red; background: #ffe6e6; padding: 15px; border-radius: 5px;'>";
    echo "<strong>❌ ERROR:</strong> Failed to connect to sendmail.php<br>";
    echo "This could mean:<br>";
    echo "• PHP file has syntax errors<br>";
    echo "• Server configuration issues<br>";
    echo "• File permissions problems<br>";
    echo "</div>";
} else {
    $response = json_decode($result, true);
    
    if ($response && isset($response['success'])) {
        if ($response['success']) {
            echo "<div style='color: green; background: #e6ffe6; padding: 15px; border-radius: 5px;'>";
            echo "<strong>✅ SUCCESS:</strong> Email sent successfully!<br>";
            echo "Message: " . htmlspecialchars($response['message']) . "<br>";
            echo "<strong>Check chris@homemine.com inbox for the test email.</strong>";
            echo "</div>";
        } else {
            echo "<div style='color: red; background: #ffe6e6; padding: 15px; border-radius: 5px;'>";
            echo "<strong>❌ FAILED:</strong> Email sending failed<br>";
            echo "Error: " . htmlspecialchars($response['error']);
            echo "</div>";
        }
    } else {
        echo "<div style='color: orange; background: #fff3cd; padding: 15px; border-radius: 5px;'>";
        echo "<strong>⚠️ UNEXPECTED RESPONSE:</strong><br>";
        echo "Raw response: " . htmlspecialchars($result);
        echo "</div>";
    }
}

echo "<h2>HTTP Response Headers:</h2>";
if (isset($http_response_header)) {
    echo "<pre>" . implode("\n", $http_response_header) . "</pre>";
} else {
    echo "<p>No response headers available</p>";
}

echo "<hr>";
echo "<p><strong>Next Steps:</strong></p>";
echo "<ul>";
echo "<li>If successful: Check chris@homemine.com inbox</li>";
echo "<li>If failed: Check error logs in cPanel</li>";
echo "<li>Upload this test file to GoDaddy and run it there</li>";
echo "</ul>";

echo "<p><a href='test-email.php'>Run Test Again</a></p>";
?>