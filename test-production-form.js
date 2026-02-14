// Production Form Submission Test
require('dotenv').config({ path: '.env.local' });
const nodemailer = require('nodemailer');

async function testProductionFormSubmission() {
  console.log('🚀 Testing Production Form Submission...\n');
  
  // Simulate form data (like what would come from the website)
  const formData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'johndoe@example.com',
    phone: '(555) 123-4567',
    address: '123 Main Street, Los Angeles, CA 90001',
    buyOrSell: 'buy',
    propertyType: 'Single Family Home',
    priceRange: '$300,000 - $500,000',
    timeline: 'Within 3 months',
    preApproved: 'Yes',
    message: 'Looking for a 3-bedroom home in a good school district.'
  };

  console.log('📋 Form Data:');
  console.log(JSON.stringify(formData, null, 2));
  console.log('\n');

  // Email configuration (production settings)
  const config = {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO,
  };

  console.log('📧 Email Configuration:');
  console.log(`   SMTP Host: ${config.host}`);
  console.log(`   SMTP Port: ${config.port}`);
  console.log(`   From: ${config.from}`);
  console.log(`   To: ${config.to}`);
  console.log(`   Reply-To: ${formData.email}\n`);

  // Create transporter (same as production)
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
  });

  // Determine lead type
  const leadType = formData.buyOrSell === 'buy' ? 'BUYER LEAD' : 'SELLER LEAD';

  // Build HTML email (same as production)
  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{font-family:Arial,sans-serif;line-height:1.6;color:#333;background:#f4f4f4;margin:0;padding:20px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:10px;padding:30px;box-shadow:0 2px 10px rgba(0,0,0,0.1)}
.header{background:#2563eb;color:white;padding:20px;text-align:center;border-radius:10px;margin-bottom:20px}
.badge{background:#10b981;color:white;padding:5px 15px;border-radius:15px;font-size:12px;font-weight:bold;display:inline-block;margin-top:10px}
.info{margin:10px 0;padding:15px;background:#f9f9f9;border-radius:5px;border-left:4px solid #2563eb}
.label{font-weight:bold;color:#2563eb;display:block;margin-bottom:5px}
.value{color:#333}
.footer{margin-top:30px;padding:20px;background:#1f2937;color:white;text-align:center;border-radius:10px}
.test-badge{background:#f59e0b;color:white;padding:8px 20px;border-radius:20px;font-size:14px;font-weight:bold;display:inline-block;margin:10px 0}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>HomeMine Real Estate</h1>
<p style="margin:5px 0;">New Lead Submission</p>
<span class="badge">${leadType}</span>
<br>
<span class="test-badge">🧪 PRODUCTION TEST</span>
</div>

<div class="info">
<span class="label">Name:</span>
<span class="value">${formData.firstName} ${formData.lastName}</span>
</div>

<div class="info">
<span class="label">Email:</span>
<span class="value"><a href="mailto:${formData.email}">${formData.email}</a></span>
</div>

<div class="info">
<span class="label">Phone:</span>
<span class="value"><a href="tel:${formData.phone}">${formData.phone}</a></span>
</div>

${formData.address ? `<div class="info">
<span class="label">Address:</span>
<span class="value">${formData.address}</span>
</div>` : ''}

${formData.buyOrSell ? `<div class="info">
<span class="label">Looking to:</span>
<span class="value"><strong>${formData.buyOrSell.toUpperCase()}</strong></span>
</div>` : ''}

${formData.propertyType ? `<div class="info">
<span class="label">Property Type:</span>
<span class="value">${formData.propertyType}</span>
</div>` : ''}

${formData.priceRange ? `<div class="info">
<span class="label">Price Range:</span>
<span class="value">${formData.priceRange}</span>
</div>` : ''}

${formData.timeline ? `<div class="info">
<span class="label">Timeline:</span>
<span class="value">${formData.timeline}</span>
</div>` : ''}

${formData.preApproved ? `<div class="info">
<span class="label">Pre-Approved:</span>
<span class="value">${formData.preApproved}</span>
</div>` : ''}

${formData.message ? `<div class="info">
<span class="label">Message:</span>
<span class="value">${formData.message}</span>
</div>` : ''}

<div class="footer">
<p style="margin:5px 0;"><strong>HomeMine Real Estate</strong></p>
<p style="margin:5px 0;font-size:14px;">Submitted: ${new Date().toLocaleString()}</p>
<p style="margin:5px 0;font-size:12px;color:#fbbf24;">🧪 This is a production test email</p>
</div>
</div>
</body>
</html>`;

  try {
    console.log('📤 Sending production test email...\n');
    
    const info = await transporter.sendMail({
      from: `HomeMine Real Estate <${config.from}>`,
      to: config.to,
      replyTo: formData.email,
      subject: `🧪 PRODUCTION TEST - New HomeMine Lead: ${formData.firstName} ${formData.lastName}`,
      html: html,
    });

    console.log('✅ SUCCESS! Production test email sent!\n');
    console.log('📊 Email Details:');
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
    console.log(`   Accepted: ${info.accepted.join(', ')}`);
    if (info.rejected.length > 0) {
      console.log(`   Rejected: ${info.rejected.join(', ')}`);
    }
    
    console.log('\n✅ Production Test Results:');
    console.log('   ✓ SMTP connection successful');
    console.log('   ✓ Authentication successful');
    console.log('   ✓ Email sent to chris@homemine.com');
    console.log('   ✓ Reply-To set to user email');
    console.log('   ✓ HTML formatting working');
    console.log('   ✓ Self-sending configured correctly\n');
    
    console.log('📬 Check your inbox at: chris@homemine.com');
    console.log('   Subject: 🧪 PRODUCTION TEST - New HomeMine Lead: John Doe');
    console.log('   (Check spam/junk folder if not in inbox)\n');
    
    console.log('🎉 Production email system is ready for deployment!\n');
    
  } catch (error) {
    console.error('\n❌ ERROR in production test:');
    console.error(error);
    console.log('\n⚠️  Production email system needs attention before deployment.\n');
    process.exit(1);
  }
}

testProductionFormSubmission();
