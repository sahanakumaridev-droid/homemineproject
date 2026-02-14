// Test script to send self-email to chris@homemine.com
require('dotenv').config({ path: '.env.local' });
const nodemailer = require('nodemailer');

async function sendSelfEmail() {
  console.log('🚀 Starting self-email test...\n');
  
  const config = {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM,
  };

  console.log('📧 Email Configuration:');
  console.log(`   Host: ${config.host}`);
  console.log(`   Port: ${config.port}`);
  console.log(`   User: ${config.user}`);
  console.log(`   From: ${config.from}`);
  console.log(`   To: ${config.from} (SELF-SENDING)\n`);

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: false, // STARTTLS
    auth: {
      user: config.user,
      pass: config.pass,
    },
    tls: {
      ciphers: 'SSLv3',
      rejectUnauthorized: false,
    },
    debug: true,
    logger: true,
  });

  // Email content
  const mailOptions = {
    from: `HomeMine Test <${config.from}>`,
    to: config.from, // SELF-SENDING: Same as FROM
    subject: '✅ Self-Send Test Email - HomeMine',
    html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{font-family:Arial,sans-serif;line-height:1.6;color:#333;background:#f4f4f4;margin:0;padding:20px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:10px;padding:30px;box-shadow:0 2px 10px rgba(0,0,0,0.1)}
.header{background:#10b981;color:white;padding:20px;text-align:center;border-radius:10px;margin-bottom:20px}
.badge{background:#2563eb;color:white;padding:5px 15px;border-radius:15px;font-size:12px;font-weight:bold;display:inline-block;margin-top:10px}
.info{margin:10px 0;padding:15px;background:#f9f9f9;border-radius:5px;border-left:4px solid #10b981}
.label{font-weight:bold;color:#10b981;display:block;margin-bottom:5px}
.value{color:#333}
.footer{margin-top:30px;padding:20px;background:#1f2937;color:white;text-align:center;border-radius:10px}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>✅ Self-Send Test Successful!</h1>
<p style="margin:5px 0;">HomeMine Email System</p>
<span class="badge">SELF-SENDING TEST</span>
</div>

<div class="info">
<span class="label">Test Type:</span>
<span class="value">Self-Sending Email (FROM = TO)</span>
</div>

<div class="info">
<span class="label">From Address:</span>
<span class="value">${config.from}</span>
</div>

<div class="info">
<span class="label">To Address:</span>
<span class="value">${config.from}</span>
</div>

<div class="info">
<span class="label">SMTP Server:</span>
<span class="value">${config.host}:${config.port}</span>
</div>

<div class="info">
<span class="label">Timestamp:</span>
<span class="value">${new Date().toLocaleString()}</span>
</div>

<div class="info">
<span class="label">Status:</span>
<span class="value" style="color:#10b981;font-weight:bold;">✅ Email sent successfully!</span>
</div>

<div class="footer">
<p style="margin:5px 0;"><strong>HomeMine Real Estate</strong></p>
<p style="margin:5px 0;font-size:14px;">Email System Test - ${new Date().toLocaleString()}</p>
</div>
</div>
</body>
</html>`,
  };

  try {
    console.log('📤 Sending email...\n');
    const info = await transporter.sendMail(mailOptions);
    
    console.log('\n✅ SUCCESS! Email sent successfully!');
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
    console.log(`\n📬 Check your inbox at: ${config.from}`);
    console.log('   (Check spam/junk folder if not in inbox)\n');
    
  } catch (error) {
    console.error('\n❌ ERROR sending email:');
    console.error(error);
    process.exit(1);
  }
}

sendSelfEmail();
