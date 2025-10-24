# GoDaddy Email Not Sending - Solutions

## The Problem
GoDaddy often restricts or blocks PHP `mail()` function to prevent spam.

## Solution 1: Enable PHP mail() (Ask GoDaddy)

Contact GoDaddy Support and ask them to:
1. Enable PHP `mail()` function for your account
2. Whitelist your domain for sending emails
3. Configure SPF records

## Solution 2: Use GoDaddy's Email Relay (Recommended)

### Steps:

1. **In cPanel, go to "Email Accounts"**
2. **Create an email**: `noreply@yourdomain.com`
3. **Note the password**

4. **Update sendmail.php** with SMTP settings:
   - SMTP Host: `relay-hosting.secureserver.net`
   - SMTP Port: `25` or `587`
   - Username: `noreply@yourdomain.com`
   - Password: (your email password)

## Solution 3: Use Gmail SMTP

If you have a Gmail account, you can use it:

1. **Enable 2-Step Verification** in Gmail
2. **Create App Password**: https://myaccount.google.com/apppasswords
3. **Use these settings**:
   - SMTP Host: `smtp.gmail.com`
   - SMTP Port: `587`
   - Username: `your-email@gmail.com`
   - Password: (app password)

## Solution 4: Current Backup System

The current sendmail.php now:
1. Tries to send email
2. If it fails, saves lead to `leads_backup.txt`
3. Returns success to user

### Check Backup Leads:
- Login to cPanel File Manager
- Look for `leads_backup.txt` in public_html
- Download and check for leads

## Solution 5: Use Third-Party Service

### A. SendGrid (Free tier: 100 emails/day)
1. Sign up: https://sendgrid.com
2. Get API key
3. Use SendGrid's PHP library

### B. Mailgun (Free tier: 5,000 emails/month)
1. Sign up: https://mailgun.com
2. Get API key
3. Use Mailgun's API

### C. Amazon SES (Very cheap)
1. Sign up for AWS
2. Verify domain
3. Use SES SMTP

## Quick Test

Create `test-email-methods.php`:

```php
<?php
// Test 1: Basic mail()
$test1 = mail('sana@zeorbit.com', 'Test 1', 'Basic mail test');
echo "Test 1 (basic mail): " . ($test1 ? 'SUCCESS' : 'FAILED') . "<br>";

// Test 2: With headers
$headers = "From: noreply@" . $_SERVER['HTTP_HOST'];
$test2 = mail('sana@zeorbit.com', 'Test 2', 'With headers', $headers);
echo "Test 2 (with headers): " . ($test2 ? 'SUCCESS' : 'FAILED') . "<br>";

// Test 3: With additional params
$test3 = mail('sana@zeorbit.com', 'Test 3', 'With params', $headers, '-fnoreply@' . $_SERVER['HTTP_HOST']);
echo "Test 3 (with params): " . ($test3 ? 'SUCCESS' : 'FAILED') . "<br>";

// Check if mail function exists
echo "<br>mail() function: " . (function_exists('mail') ? 'EXISTS' : 'DISABLED');
?>
```

Visit: `https://yourdomain.com/test-email-methods.php`

## Recommended Action

**Option A: Quick Fix (Current)**
- Leads are saved to `leads_backup.txt`
- Check file daily for new leads
- Manually email yourself the leads

**Option B: Best Solution**
1. Contact GoDaddy support
2. Ask to enable PHP mail() or get SMTP relay details
3. Update sendmail.php with SMTP settings

**Option C: Use External Service**
- Sign up for SendGrid (free)
- Use their API instead of PHP mail()
- 100% reliable delivery

## Current Status

✅ Form submissions work
✅ Leads are saved to backup file
❌ Email delivery blocked by GoDaddy
📧 Need to enable email sending

Your leads are NOT lost - they're saved in `leads_backup.txt`!
