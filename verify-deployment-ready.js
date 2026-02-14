#!/usr/bin/env node

/**
 * Deployment Verification Script
 * Checks if the out folder is ready for GoDaddy deployment
 */

const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'out');

console.log('🔍 Verifying deployment readiness...\n');

const checks = {
  passed: [],
  failed: [],
  warnings: []
};

// Required files
const requiredFiles = [
  '.htaccess',
  'index.html',
  'sendmail.php',
  'test-email-production.php',
  'favicon.svg',
  'robots.txt',
  'sitemap.xml'
];

// Required directories
const requiredDirs = [
  '_next',
  'PHPMailer',
  'PHPMailer/src',
  'images',
  'get-started',
  'sell',
  'thank-you'
];

// Check if out directory exists
if (!fs.existsSync(outDir)) {
  console.log('❌ FAILED: out directory does not exist!');
  console.log('   Run: npm run build\n');
  process.exit(1);
}

console.log('✅ out directory exists\n');

// Check required files
console.log('📄 Checking required files...');
requiredFiles.forEach(file => {
  const filePath = path.join(outDir, file);
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    checks.passed.push(`✅ ${file} (${(stats.size / 1024).toFixed(2)} KB)`);
  } else {
    checks.failed.push(`❌ ${file} - MISSING`);
  }
});

// Check required directories
console.log('\n📁 Checking required directories...');
requiredDirs.forEach(dir => {
  const dirPath = path.join(outDir, dir);
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    const files = fs.readdirSync(dirPath);
    checks.passed.push(`✅ ${dir}/ (${files.length} items)`);
  } else {
    checks.failed.push(`❌ ${dir}/ - MISSING`);
  }
});

// Check PHPMailer files
console.log('\n📦 Checking PHPMailer library...');
const phpMailerFiles = [
  'PHPMailer/src/PHPMailer.php',
  'PHPMailer/src/SMTP.php',
  'PHPMailer/src/Exception.php'
];

phpMailerFiles.forEach(file => {
  const filePath = path.join(outDir, file);
  if (fs.existsSync(filePath)) {
    checks.passed.push(`✅ ${file}`);
  } else {
    checks.failed.push(`❌ ${file} - MISSING`);
  }
});

// Check sendmail.php content
console.log('\n🔧 Checking sendmail.php configuration...');
const sendmailPath = path.join(outDir, 'sendmail.php');
if (fs.existsSync(sendmailPath)) {
  const content = fs.readFileSync(sendmailPath, 'utf8');
  
  if (content.includes('SMTPDebug = 2')) {
    checks.passed.push('✅ SMTP debugging enabled');
  } else {
    checks.warnings.push('⚠️  SMTP debugging not enabled (recommended for troubleshooting)');
  }
  
  if (content.includes('chris@homemine.com')) {
    checks.passed.push('✅ Email recipient configured');
  } else {
    checks.failed.push('❌ Email recipient not configured');
  }
  
  if (content.includes('localhost')) {
    checks.passed.push('✅ GoDaddy localhost relay configured');
  } else {
    checks.warnings.push('⚠️  Localhost relay not configured');
  }
}

// Check .htaccess content
console.log('\n⚙️  Checking .htaccess configuration...');
const htaccessPath = path.join(outDir, '.htaccess');
if (fs.existsSync(htaccessPath)) {
  const content = fs.readFileSync(htaccessPath, 'utf8');
  
  if (content.includes('RewriteEngine On')) {
    checks.passed.push('✅ URL rewriting enabled');
  } else {
    checks.failed.push('❌ URL rewriting not enabled');
  }
  
  if (content.includes('sendmail.php')) {
    checks.passed.push('✅ PHP files excluded from rewrite rules');
  } else {
    checks.warnings.push('⚠️  PHP files may be affected by rewrite rules');
  }
}

// Calculate total size
console.log('\n📊 Calculating deployment size...');
function getDirSize(dirPath) {
  let size = 0;
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);
    
    if (stats.isDirectory()) {
      size += getDirSize(filePath);
    } else {
      size += stats.size;
    }
  });
  
  return size;
}

const totalSize = getDirSize(outDir);
const sizeMB = (totalSize / (1024 * 1024)).toFixed(2);
checks.passed.push(`✅ Total deployment size: ${sizeMB} MB`);

// Print results
console.log('\n' + '='.repeat(60));
console.log('📋 VERIFICATION RESULTS');
console.log('='.repeat(60) + '\n');

if (checks.passed.length > 0) {
  console.log('✅ PASSED CHECKS:');
  checks.passed.forEach(check => console.log('   ' + check));
  console.log('');
}

if (checks.warnings.length > 0) {
  console.log('⚠️  WARNINGS:');
  checks.warnings.forEach(warning => console.log('   ' + warning));
  console.log('');
}

if (checks.failed.length > 0) {
  console.log('❌ FAILED CHECKS:');
  checks.failed.forEach(fail => console.log('   ' + fail));
  console.log('');
}

// Final verdict
console.log('='.repeat(60));
if (checks.failed.length === 0) {
  console.log('🎉 DEPLOYMENT READY!');
  console.log('');
  console.log('Next steps:');
  console.log('1. Read DEPLOY_TO_GODADDY.md for deployment instructions');
  console.log('2. Upload contents of out/ folder to GoDaddy public_html/');
  console.log('3. Run test-email-production.php on server');
  console.log('4. Test your website and forms');
  console.log('');
  console.log('📦 Upload the CONTENTS of the out/ folder, not the folder itself!');
  process.exit(0);
} else {
  console.log('❌ NOT READY FOR DEPLOYMENT');
  console.log('');
  console.log('Please fix the failed checks above and run:');
  console.log('   npm run build');
  console.log('   node verify-deployment-ready.js');
  process.exit(1);
}
