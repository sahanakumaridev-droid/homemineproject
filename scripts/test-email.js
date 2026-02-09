// Test script for Microsoft SMTP email configuration
require('dotenv').config({ path: '.env.local' });
const nodemailer = require('nodemailer');

async function testEmail() {
  console.log('🔧 Testing Microsoft SMTP Configuration...\n');
  
  console.log('Configuration:');
  console.log('- Host:', process.env.SMTP_HOST);
  console.log('- Port:', process.env.SMTP_PORT);
  console.log('- User:', process.env.SMTP_USER);
  console.log('- From:', process.env.EMAIL_FROM);
  console.log('- To:', process.env.EMAIL_TO);
  console.log('');

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false, // Use STARTTLS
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
    console.log('📧 Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified successfully!\n');

    console.log('📨 Sending test email...');
    const info = await transporter.sendMail({
      from: `"HomeMine Real Estate" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      subject: 'Test Email - Microsoft SMTP Configuration',
      html: `
        <h2>✅ Email Configuration Test Successful!</h2>
        <p>This is a test email from HomeMine Real Estate.</p>
        <p><strong>SMTP Server:</strong> ${process.env.SMTP_HOST}</p>
        <p><strong>Sent at:</strong> ${new Date().toLocaleString()}</p>
        <p>If you're reading this, your Microsoft SMTP configuration is working correctly!</p>
      `,
    });

    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('\n🎉 Test completed successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code) console.error('Error Code:', error.code);
    if (error.response) console.error('Server Response:', error.response);
    process.exit(1);
  }
}

testEmail();
