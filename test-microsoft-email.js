// Test Microsoft 365 Email
const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function testEmail() {
  console.log('🔧 Testing Microsoft 365 SMTP...\n');
  console.log('Configuration:');
  console.log('- SMTP Host:', process.env.SMTP_HOST);
  console.log('- SMTP Port:', process.env.SMTP_PORT);
  console.log('- SMTP User:', process.env.SMTP_USER);
  console.log('- Email From:', process.env.EMAIL_FROM);
  console.log('- Email To:', process.env.EMAIL_TO);
  console.log('\n📧 Sending test email...\n');

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
    debug: true,
    logger: true,
  });

  try {
    const info = await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      subject: '✅ Microsoft 365 SMTP Test - HomeMine',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">🎉 Success!</h2>
          <p>Your Microsoft 365 SMTP is now working correctly!</p>
          <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Configuration:</strong></p>
            <ul>
              <li>From: ${process.env.EMAIL_FROM}</li>
              <li>To: ${process.env.EMAIL_TO}</li>
              <li>SMTP: ${process.env.SMTP_HOST}:${process.env.SMTP_PORT}</li>
            </ul>
          </div>
          <p>Your website forms will now send emails from <strong>chris@homemine.com</strong></p>
          <p style="color: #10b981; font-weight: bold;">✅ Email system is ready for production!</p>
        </div>
      `,
    });

    console.log('✅ SUCCESS! Email sent:', info.messageId);
    console.log('📬 Check your inbox at:', process.env.EMAIL_TO);
    console.log('\n🎉 Microsoft 365 SMTP is working correctly!');
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    if (error.message.includes('SmtpClientAuthentication')) {
      console.log('\n⏰ SMTP AUTH might still be propagating. Wait 15-30 minutes and try again.');
    }
  }
}

testEmail();
