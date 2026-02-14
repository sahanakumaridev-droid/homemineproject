<?php
/**
 * Test Mailer - Send from chris@homemine.com to any address
 * Use this to test if chris@homemine.com can send emails
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

// Handle form submission
if (isset($_POST['send_test'])) {
    header('Content-Type: application/json');
    
    $to = filter_var($_POST['to_email'], FILTER_SANITIZE_EMAIL);
    $method = $_POST['method'] ?? 'phpmail';
    
    if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'error' => 'Invalid email address']);
        exit;
    }
    
    $subject = 'Test Email from chris@homemine.com - ' . date('H:i:s');
    $html = '<!DOCTYPE html>
<html>
<head>
<style>
body{font-family:Arial,sans-serif;padding:20px;background:#f4f4f4;}
.container{max-width:600px;margin:0 auto;background:white;padding:30px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.1);}
.header{background:#2563eb;color:white;padding:20px;text-align:center;border-radius:10px;margin-bottom:20px;}
.success{color:#10b981;font-weight:bold;font-size:18px;}
.info{background:#dbeafe;padding:15px;border-radius:5px;margin:10px 0;}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>✓ Test Email Successful!</h1>
</div>
<p class="success">This email was sent successfully from chris@homemine.com</p>
<div class="info">
<p><strong>From:</strong> chris@homemine.com</p>
<p><strong>To:</strong> ' . htmlspecialchars($to) . '</p>
<p><strong>Method:</strong> ' . htmlspecialchars($method) . '</p>
<p><strong>Time:</strong> ' . date('Y-m-d H:i:s') . '</p>
</div>
<p>If you received this email, it means chris@homemine.com can send emails successfully!</p>
</div>
</body>
</html>';
    
    try {
        if ($method === 'phpmailer') {
            // PHPMailer with localhost relay
            $mail = new PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = 'localhost';
            $mail->Port = 25;
            $mail->SMTPSecure = false;
            $mail->SMTPAuth = false;
            $mail->SMTPAutoTLS = false;
            $mail->Timeout = 30;
            
            $mail->setFrom('chris@homemine.com', 'Chris - HomeMine');
            $mail->addAddress($to);
            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Body = $html;
            
            $result = $mail->send();
            $error = $mail->ErrorInfo;
            
        } else {
            // PHP mail() function
            $headers = "MIME-Version: 1.0\r\n";
            $headers .= "Content-type: text/html; charset=UTF-8\r\n";
            $headers .= "From: Chris - HomeMine <chris@homemine.com>\r\n";
            $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
            
            $result = mail($to, $subject, $html, $headers);
            $error = $result ? '' : 'PHP mail() returned false';
        }
        
        if ($result) {
            echo json_encode([
                'success' => true,
                'message' => 'Email sent successfully',
                'method' => $method,
                'from' => 'chris@homemine.com',
                'to' => $to,
                'timestamp' => date('Y-m-d H:i:s')
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'error' => $error ?: 'Failed to send email'
            ]);
        }
        
    } catch (Exception $e) {
        echo json_encode([
            'success' => false,
            'error' => $e->getMessage()
        ]);
    }
    exit;
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>Test Mailer - chris@homemine.com</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            max-width: 600px;
            width: 100%;
            padding: 40px;
        }
        h1 {
            color: #2563eb;
            margin-bottom: 10px;
            font-size: 28px;
        }
        .subtitle {
            color: #64748b;
            margin-bottom: 30px;
            font-size: 14px;
        }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 8px;
            color: #334155;
            font-weight: 600;
            font-size: 14px;
        }
        input[type="email"] {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid #e2e8f0;
            border-radius: 10px;
            font-size: 16px;
            transition: all 0.3s;
        }
        input[type="email"]:focus {
            outline: none;
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .radio-group {
            display: flex;
            gap: 20px;
            margin-top: 10px;
        }
        .radio-option {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .radio-option input[type="radio"] {
            width: 18px;
            height: 18px;
            cursor: pointer;
        }
        .radio-option label {
            margin: 0;
            cursor: pointer;
            font-weight: 400;
        }
        button {
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 10px;
        }
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(37, 99, 235, 0.3);
        }
        button:active {
            transform: translateY(0);
        }
        button:disabled {
            background: #94a3b8;
            cursor: not-allowed;
            transform: none;
        }
        #result {
            margin-top: 20px;
            padding: 16px;
            border-radius: 10px;
            display: none;
            animation: slideIn 0.3s ease;
        }
        @keyframes slideIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .success {
            background: #d1fae5;
            border: 2px solid #10b981;
            color: #065f46;
        }
        .error {
            background: #fee2e2;
            border: 2px solid #ef4444;
            color: #991b1b;
        }
        .info-box {
            background: #f1f5f9;
            padding: 16px;
            border-radius: 10px;
            margin-top: 20px;
            border-left: 4px solid #2563eb;
        }
        .info-box h3 {
            color: #2563eb;
            font-size: 14px;
            margin-bottom: 8px;
        }
        .info-box ul {
            margin-left: 20px;
            color: #475569;
            font-size: 13px;
            line-height: 1.6;
        }
        .quick-test {
            display: flex;
            gap: 10px;
            margin-top: 15px;
        }
        .quick-test button {
            flex: 1;
            padding: 10px;
            font-size: 14px;
            background: #f1f5f9;
            color: #334155;
        }
        .quick-test button:hover {
            background: #e2e8f0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📧 Test Mailer</h1>
        <p class="subtitle">Send test email from chris@homemine.com</p>
        
        <form id="testForm">
            <div class="form-group">
                <label for="to_email">Recipient Email Address:</label>
                <input type="email" id="to_email" name="to_email" placeholder="Enter email address" required>
            </div>
            
            <div class="form-group">
                <label>Sending Method:</label>
                <div class="radio-group">
                    <div class="radio-option">
                        <input type="radio" id="phpmail" name="method" value="phpmail" checked>
                        <label for="phpmail">PHP mail()</label>
                    </div>
                    <div class="radio-option">
                        <input type="radio" id="phpmailer" name="method" value="phpmailer">
                        <label for="phpmailer">PHPMailer (SMTP)</label>
                    </div>
                </div>
            </div>
            
            <button type="submit">Send Test Email</button>
            
            <div class="quick-test">
                <button type="button" onclick="quickTest('chris@homemine.com')">Test to Self</button>
                <button type="button" onclick="quickTest('homemineinfo@gmail.com')">Test to Gmail</button>
            </div>
        </form>
        
        <div id="result"></div>
        
        <div class="info-box">
            <h3>What This Tests:</h3>
            <ul>
                <li>Can chris@homemine.com send emails?</li>
                <li>Does the email reach the recipient?</li>
                <li>Which method works better (PHP mail vs PHPMailer)?</li>
                <li>Is chris@homemine.com being filtered/blocked?</li>
            </ul>
        </div>
    </div>

    <script>
    function quickTest(email) {
        document.getElementById('to_email').value = email;
        document.getElementById('testForm').dispatchEvent(new Event('submit'));
    }
    
    document.getElementById('testForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const button = this.querySelector('button[type="submit"]');
        const result = document.getElementById('result');
        const formData = new FormData(this);
        formData.append('send_test', '1');
        
        button.disabled = true;
        button.textContent = 'Sending...';
        result.style.display = 'none';
        
        fetch('test-mailer.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            result.style.display = 'block';
            
            if (data.success) {
                result.className = 'success';
                result.innerHTML = `
                    <strong>✓ Email Sent Successfully!</strong><br><br>
                    <strong>From:</strong> ${data.from}<br>
                    <strong>To:</strong> ${data.to}<br>
                    <strong>Method:</strong> ${data.method}<br>
                    <strong>Time:</strong> ${data.timestamp}<br><br>
                    <em>Check the recipient's inbox (and spam folder)</em>
                `;
            } else {
                result.className = 'error';
                result.innerHTML = `
                    <strong>✗ Failed to Send</strong><br><br>
                    <strong>Error:</strong> ${data.error}
                `;
            }
            
            button.disabled = false;
            button.textContent = 'Send Test Email';
        })
        .catch(error => {
            result.style.display = 'block';
            result.className = 'error';
            result.innerHTML = `<strong>✗ Error:</strong> ${error.message}`;
            button.disabled = false;
            button.textContent = 'Send Test Email';
        });
    });
    </script>
</body>
</html>
