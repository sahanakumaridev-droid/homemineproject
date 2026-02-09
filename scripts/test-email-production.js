#!/usr/bin/env node

/**
 * Production Email Testing Script
 * Tests all configured email providers (Gmail, Brevo, Resend)
 * 
 * Usage:
 *   node scripts/test-email-production.js
 *   node scripts/test-email-production.js --provider=gmail
 *   node scripts/test-email-production.js --provider=brevo
 *   node scripts/test-email-production.js --provider=resend
 */

require('dotenv').config({ path: '.env.local' });
const nodemailer = require('nodemailer');

// Parse command line arguments
const args = process.argv.slice(2);
const providerArg = args.find(arg => arg.startsWith('--provider='));
const selectedProvider = providerArg ? providerArg.split('=')[1] : 'all';

// Email configurations
const configs = {
  gmail: {
    name: 'Gmail SMTP',
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
    envVars: ['GMAIL_USER', 'GMAIL_APP_PASSWORD'],
  },
  brevo: {
    name: 'Brevo (Sendinblue)',
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.BREVO_USER,
      pass: process.env.BREVO_SMTP_KEY,
    },
    envVars: ['BREVO_USER', 'BREVO_SMTP_KEY'],
  },
  default: {
    name: 'Default SMTP (from .env)',
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    envVars: ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'],
  },
};

// Test email content
const testEmail = {
  subject: '🚀 Production Email Test - HomeMine',
  html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Email Configuration Test</h2>
      <p>This is a test email from your HomeMine production server.</p>
      <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Test Details:</strong></p>
        <ul>
          <li>Timestamp: ${new Date().toISOString()}</li>
          <li>Environment: ${process.env.NODE_ENV || 'development'}</li>
          <li>Server: ${process.env.VERCEL_URL || 'localhost'}</li>
        </ul>
      </div>
      <p style="color: #16a34a;">✅ If you received this email, your SMTP configuration is working correctly!</p>
    </div>
  `,
  text: 'Production email test from HomeMine. If you received this, your SMTP is working!',
};

// Check if environment variables are set
function checkEnvVars(envVars) {
  const missing = envVars.filter(varName => !process.env[varName]);
  return {
    isValid: missing.length === 0,
    missing,
  };
}

// Test a specific provider
async function testProvider(providerKey, config) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Testing: ${config.name}`);
  console.log('='.repeat(60));

  // Check environment variables
  const envCheck = checkEnvVars(config.envVars);
  if (!envCheck.isValid) {
    console.log('❌ Missing environment variables:', envCheck.missing.join(', '));
    console.log('⚠️  Skipping this provider\n');
    return { provider: providerKey, success: false, error: 'Missing env vars' };
  }

  console.log('✅ Environment variables found');
  console.log(`📧 SMTP Host: ${config.host}:${config.port}`);
  console.log(`👤 User: ${config.auth.user}`);

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: config.auth,
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Verify connection
    console.log('\n🔄 Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified');

    // Send test email
    console.log('📤 Sending test email...');
    const testRecipient = process.env.TEST_EMAIL || config.auth.user;
    
    const info = await transporter.sendMail({
      from: `"HomeMine Test" <${config.auth.user}>`,
      to: testRecipient,
      subject: testEmail.subject,
      html: testEmail.html,
      text: testEmail.text,
    });

    console.log('✅ Email sent successfully!');
    console.log(`📬 Message ID: ${info.messageId}`);
    console.log(`📨 Sent to: ${testRecipient}`);
    
    return { provider: providerKey, success: true, messageId: info.messageId };
  } catch (error) {
    console.log('❌ Error:', error.message);
    if (error.code) console.log(`   Code: ${error.code}`);
    if (error.command) console.log(`   Command: ${error.command}`);
    
    return { provider: providerKey, success: false, error: error.message };
  }
}

// Test Resend (if configured)
async function testResend() {
  console.log(`\n${'='.repeat(60)}`);
  console.log('Testing: Resend API');
  console.log('='.repeat(60));

  if (!process.env.RESEND_API_KEY) {
    console.log('❌ RESEND_API_KEY not found in environment');
    console.log('⚠️  Skipping Resend test\n');
    return { provider: 'resend', success: false, error: 'Missing API key' };
  }

  try {
    const { Resend } = require('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    console.log('✅ Resend API key found');
    console.log('📤 Sending test email via Resend...');

    const testRecipient = process.env.TEST_EMAIL || 'test@example.com';
    
    const { data, error } = await resend.emails.send({
      from: 'HomeMine <noreply@homemine.com>',
      to: [testRecipient],
      subject: testEmail.subject,
      html: testEmail.html,
    });

    if (error) {
      console.log('❌ Resend error:', error);
      return { provider: 'resend', success: false, error: error.message };
    }

    console.log('✅ Email sent successfully via Resend!');
    console.log(`📬 Message ID: ${data.id}`);
    console.log(`📨 Sent to: ${testRecipient}`);
    
    return { provider: 'resend', success: true, messageId: data.id };
  } catch (error) {
    console.log('❌ Error:', error.message);
    if (error.message.includes('Cannot find module')) {
      console.log('💡 Install Resend: npm install resend');
    }
    return { provider: 'resend', success: false, error: error.message };
  }
}

// Main execution
async function main() {
  console.log('\n🚀 HomeMine Production Email Testing');
  console.log('====================================\n');

  if (!process.env.TEST_EMAIL) {
    console.log('💡 Tip: Set TEST_EMAIL in .env.local to specify recipient');
    console.log('   Otherwise, emails will be sent to the SMTP user address\n');
  }

  const results = [];

  // Test selected provider or all
  if (selectedProvider === 'all') {
    // Test all SMTP providers
    for (const [key, config] of Object.entries(configs)) {
      const result = await testProvider(key, config);
      results.push(result);
    }
    
    // Test Resend
    const resendResult = await testResend();
    results.push(resendResult);
  } else if (selectedProvider === 'resend') {
    const resendResult = await testResend();
    results.push(resendResult);
  } else if (configs[selectedProvider]) {
    const result = await testProvider(selectedProvider, configs[selectedProvider]);
    results.push(result);
  } else {
    console.log(`❌ Unknown provider: ${selectedProvider}`);
    console.log('Available providers: gmail, brevo, default, resend, all');
    process.exit(1);
  }

  // Summary
  console.log(`\n${'='.repeat(60)}`);
  console.log('📊 Test Summary');
  console.log('='.repeat(60));
  
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);

  console.log(`\n✅ Successful: ${successful.length}`);
  successful.forEach(r => console.log(`   - ${r.provider}`));

  if (failed.length > 0) {
    console.log(`\n❌ Failed: ${failed.length}`);
    failed.forEach(r => console.log(`   - ${r.provider}: ${r.error}`));
  }

  console.log('\n' + '='.repeat(60) + '\n');

  // Exit with appropriate code
  process.exit(failed.length > 0 ? 1 : 0);
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
