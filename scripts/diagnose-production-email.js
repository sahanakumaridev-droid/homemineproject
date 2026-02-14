#!/usr/bin/env node
/**
 * Production Email Diagnostic Tool
 * Tests Microsoft 365 SMTP connection and configuration
 */

const nodemailer = require('nodemailer');
const dns = require('dns').promises;
const net = require('net');

// ANSI colors
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title) {
  console.log('\n' + '='.repeat(60));
  log(title, 'cyan');
  console.log('='.repeat(60));
}

// Test DNS resolution
async function testDNS(hostname) {
  try {
    const addresses = await dns.resolve4(hostname);
    log(`✅ DNS Resolution: ${hostname} → ${addresses[0]}`, 'green');
    return true;
  } catch (error) {
    log(`❌ DNS Resolution Failed: ${error.message}`, 'red');
    return false;
  }
}

// Test port connectivity
async function testPort(host, port) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port, timeout: 5000 });
    
    socket.on('connect', () => {
      log(`✅ Port ${port} is open on ${host}`, 'green');
      socket.destroy();
      resolve(true);
    });
    
    socket.on('timeout', () => {
      log(`❌ Connection timeout on port ${port}`, 'red');
      socket.destroy();
      resolve(false);
    });
    
    socket.on('error', (error) => {
      log(`❌ Port ${port} connection failed: ${error.message}`, 'red');
      resolve(false);
    });
  });
}

// Test SMTP authentication
async function testSMTPAuth(config) {
  try {
    log(`Testing SMTP: ${config.host}:${config.port}`, 'blue');
    log(`User: ${config.auth.user}`, 'blue');
    
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: false,
      auth: config.auth,
      debug: true,
      logger: false,
    });

    // Verify connection
    await transporter.verify();
    log('✅ SMTP Authentication Successful', 'green');
    return { success: true, transporter };
  } catch (error) {
    log(`❌ SMTP Authentication Failed: ${error.message}`, 'red');
    
    // Check for specific errors
    if (error.message.includes('SmtpClientAuthentication')) {
      log('⚠️  SMTP AUTH is disabled for this tenant', 'yellow');
      log('   Solution: Enable SMTP AUTH in Microsoft 365 Admin Center', 'yellow');
      log('   See: ENABLE_MICROSOFT_SMTP.md', 'yellow');
    } else if (error.message.includes('Invalid login')) {
      log('⚠️  Invalid credentials', 'yellow');
      log('   Check SMTP_USER and SMTP_PASS in environment variables', 'yellow');
    }
    
    return { success: false, error };
  }
}

// Send test email
async function sendTestEmail(transporter, from, to) {
  try {
    const info = await transporter.sendMail({
      from: `HomeMine Test <${from}>`,
      to: to,
      subject: `Test Email - ${new Date().toISOString()}`,
      html: `
        <h2>✅ Email Configuration Test</h2>
        <p>This is a test email from your HomeMine production server.</p>
        <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>From:</strong> ${from}</p>
        <p><strong>To:</strong> ${to}</p>
        <hr>
        <p>If you received this, your email configuration is working correctly!</p>
      `,
    });

    log(`✅ Test email sent successfully`, 'green');
    log(`   Message ID: ${info.messageId}`, 'green');
    return true;
  } catch (error) {
    log(`❌ Failed to send test email: ${error.message}`, 'red');
    return false;
  }
}

// Main diagnostic function
async function runDiagnostics() {
  section('🔍 Production Email Diagnostics');
  
  // Load environment variables
  require('dotenv').config({ path: '.env.local' });
  
  const config = {
    host: process.env.SMTP_HOST || 'smtp.office365.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: process.env.EMAIL_TO || process.env.SMTP_USER,
  };

  // Display configuration
  section('📋 Current Configuration');
  log(`SMTP Host: ${config.host}`, 'blue');
  log(`SMTP Port: ${config.port}`, 'blue');
  log(`SMTP User: ${config.user}`, 'blue');
  log(`SMTP Pass: ${config.pass ? '***' + config.pass.slice(-4) : 'NOT SET'}`, 'blue');
  log(`Email From: ${config.from}`, 'blue');
  log(`Email To: ${config.to}`, 'blue');

  // Check for missing configuration
  if (!config.user || !config.pass) {
    log('\n❌ Missing SMTP credentials in .env.local', 'red');
    log('   Required: SMTP_USER and SMTP_PASS', 'yellow');
    process.exit(1);
  }

  // Test 1: DNS Resolution
  section('🌐 Test 1: DNS Resolution');
  const dnsOk = await testDNS(config.host);
  
  // Test 2: Port Connectivity
  section('🔌 Test 2: Port Connectivity');
  const portOk = await testPort(config.host, config.port);
  
  // Test 3: SMTP Authentication
  section('🔐 Test 3: SMTP Authentication');
  const authResult = await testSMTPAuth({
    host: config.host,
    port: config.port,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  // Test 4: Send Test Email
  if (authResult.success) {
    section('📧 Test 4: Send Test Email');
    await sendTestEmail(authResult.transporter, config.from, config.to);
  }

  // Summary
  section('📊 Diagnostic Summary');
  log(`DNS Resolution: ${dnsOk ? '✅ PASS' : '❌ FAIL'}`, dnsOk ? 'green' : 'red');
  log(`Port Connectivity: ${portOk ? '✅ PASS' : '❌ FAIL'}`, portOk ? 'green' : 'red');
  log(`SMTP Authentication: ${authResult.success ? '✅ PASS' : '❌ FAIL'}`, authResult.success ? 'green' : 'red');

  // Recommendations
  section('💡 Recommendations');
  
  if (!authResult.success) {
    log('1. Enable SMTP AUTH in Microsoft 365:', 'yellow');
    log('   - Go to https://admin.microsoft.com', 'yellow');
    log('   - Settings → Org settings → Modern authentication', 'yellow');
    log('   - Enable "Authenticated SMTP"', 'yellow');
    log('   - Wait 15-30 minutes for changes to propagate', 'yellow');
    log('', 'yellow');
    log('2. Alternative: Use Microsoft Graph API (no SMTP AUTH needed)', 'yellow');
    log('   - See: MICROSOFT_EMAIL_SETUP.md', 'yellow');
    log('', 'yellow');
    log('3. Fallback: Use Gmail SMTP', 'yellow');
    log('   - Uncomment Gmail section in .env.local', 'yellow');
  } else {
    log('✅ All tests passed! Your email configuration is working.', 'green');
    log('', 'green');
    log('Next steps:', 'blue');
    log('1. Deploy to production with same environment variables', 'blue');
    log('2. Test form submissions on production', 'blue');
    log('3. Monitor email delivery in Microsoft 365 admin', 'blue');
  }

  console.log('\n');
}

// Run diagnostics
runDiagnostics().catch((error) => {
  log(`\n❌ Diagnostic failed: ${error.message}`, 'red');
  console.error(error);
  process.exit(1);
});
