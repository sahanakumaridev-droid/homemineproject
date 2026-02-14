const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function sendTestEmail() {
  console.log('🚀 Starting email test...\n');
  console.log('Configuration:');
  console.log('- SMTP Host:', process.env.SMTP_HOST);
  console.log('- SMTP Port:', process.env.SMTP_PORT);
  console.log('- SMTP User:', process.env.SMTP_USER);
  console.log('- Email From:', process.env.EMAIL_FROM);
  console.log('- Test Recipient: gaddam8873@godaddy.com\n');

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      ciphers: 'SSLv3',
      rejectUnauthorized: false,
    },
    debug: true,
    logger: true,
  });

  try {
    console.log('📧 Sending test email...\n');
    
    const info = await transporter.sendMail({
      from: `HomeMine Real Estate <${process.env.EMAIL_FROM}>`,
      to: 'gaddam8873@godaddy.com',
      subject: 'Test Email from HomeMine - GoDaddy SMTP Verification',
      html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{font-family:Arial,sans-serif;line-height:1.6;color:#333;background:#f4f4f4;margin:0;padding:20px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:10px;padding:30px;box-shadow:0 2px 10px rgba(0,0,0,0.1)}
.header{background:#2563eb;color:white;padding:20px;text-align:center;border-radius:10px;margin-bottom:20px}
.badge{background:#10b981;color:white;padding:5px 15px;border-radius:15px;font-size:12px;font-weight:bold;display:inline-block;margin-top:10px}
.content{padding:20px;background:#f9f9f9;border-radius:5px;margin:20px 0}
.footer{margin-top:30px;padding:20px;background:#1f2937;color:white;text-align:center;border-radius:10px}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>✅ HomeMine Email Test</h1>
<span class="badge">SMTP VERIFICATION</span>
</div>

<div class="content">
<h2>GoDaddy SMTP Test Successful!</h2>
<p>This is a test email sent from HomeMine Real Estate using Microsoft 365 SMTP via GoDaddy hosting.</p>
<p><strong>Configuration Details:</strong></p>
<ul>
<li>SMTP Server: smtp.office365.com</li>
<li>Port: 587 (STARTTLS)</li>
<li>From: chris@homemine.com</li>
<li>Sent: ${new Date().toLocaleString()}</li>
</ul>
<p>If you're receiving this email, the SMTP configuration is working correctly!</p>
</div>

<div class="footer">
<p style="margin:5px 0;"><strong>HomeMine Real Estate</strong></p>
<p style="margin:5px 0;font-size:14px;">Powered by GoDaddy Hosting</p>
</div>
</div>
</body>
</html>`,
    });

    console.log('✅ SUCCESS! Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
    console.log('\n📬 Check gaddam8873@godaddy.com inbox for the test email.');
  } catch (error) {
    console.error('❌ ERROR sending email:', error);
    console.error('\nError details:', error.message);
  }
}

sendTestEmail();
