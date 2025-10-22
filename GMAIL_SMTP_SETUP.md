# Gmail SMTP Setup for GoDaddy

## The Problem
PHP's basic `mail()` function doesn't use Gmail credentials, which is why emails aren't being delivered reliably.

## The Solution
Use SMTP (Simple Mail Transfer Protocol) with your Gmail account to send emails.

## Files Created

1. **PHPMailer-sendmail.php** - Uses Gmail SMTP with your credentials
2. **sendmail-smtp.php** - Alternative SMTP implementation
3. **sendmail.php** - Original basic version (backup)

## Quick Setup

### Step 1: Use the SMTP Version

Upload `PHPMailer-sendmail.php` to your GoDaddy server and rename it:

```bash
# On your server:
mv sendmail.php sendmail-backup.php
mv PHPMailer-sendmail.php sendmail.php
```

Or manually:
1. Rename `sendmail.php` to `sendmail-backup.php`
2. Rename `PHPMailer-sendmail.php` to `sendmail.php`

### Step 2: Verify Gmail Credentials

The file already has your credentials:
- **Email:** sahanakumaridev@gmail.com
- **App Password:** sgzgyddkohbetpdd

These are configured in lines 35-38 of the file.

### Step 3: Test It

1. Submit a form on your website
2. Check your email inbox
3. Email should arrive within 1-2 minutes

## How It Works

### Basic mail() vs SMTP

**Basic mail() (not working):**
```php
mail($to, $subject, $message, $headers);
// Doesn't use Gmail credentials
// GoDaddy server sends directly
// Often blocked or goes to spam
```

**SMTP (working):**
```php
// Connects to Gmail's SMTP server
// Authenticates with your credentials
// Sends through Gmail
// More reliable delivery
```

## Configuration Details

In `PHPMailer-sendmail.php` (lines 35-44):

```php
$config = array(
    'smtp_host' => 'smtp.gmail.com',      // Gmail SMTP server
    'smtp_port' => 587,                    // TLS port
    'smtp_user' => 'sahanakumaridev@gmail.com',
    'smtp_pass' => 'sgzgyddkohbetpdd',    // Your App Password
    'from_email' => 'sahanakumaridev@gmail.com',
    'from_name' => 'HomeMine Real Estate',
    'to_email' => 'sahanakumaridev@gmail.com',
    'reply_to' => '' // Set to customer email automatically
);
```

## Troubleshooting

### Issue 1: Still not receiving emails

**Check Gmail Settings:**
1. Go to https://myaccount.google.com/security
2. Verify "2-Step Verification" is ON
3. Verify "App passwords" shows your app password
4. Try generating a new app password if needed

### Issue 2: SMTP Connection Failed

**Possible causes:**
- GoDaddy blocking outbound SMTP connections
- Firewall blocking port 587
- Gmail blocking the connection

**Solution:**
Contact GoDaddy support and ask:
"Can you enable outbound SMTP connections on port 587 for Gmail?"

### Issue 3: Authentication Failed

**Check:**
- Email address is correct
- App password is correct (16 characters, no spaces)
- 2-Step Verification is enabled in Gmail

**Generate new App Password:**
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Other (Custom name)"
3. Name it "HomeMine Website"
4. Copy the 16-character password
5. Update in sendmail.php

## Alternative: Use GoDaddy's Email

If Gmail SMTP doesn't work, use GoDaddy's email:

### Step 1: Create Email in cPanel
1. Go to cPanel → Email Accounts
2. Create: `noreply@yourdomain.com`
3. Set a password

### Step 2: Update Configuration
```php
$config = array(
    'smtp_host' => 'localhost',  // or mail.yourdomain.com
    'smtp_port' => 587,
    'smtp_user' => 'noreply@yourdomain.com',
    'smtp_pass' => 'your-email-password',
    'from_email' => 'noreply@yourdomain.com',
    'from_name' => 'HomeMine Real Estate',
    'to_email' => 'sahanakumaridev@gmail.com',
);
```

## Testing

### Test 1: Check if SMTP works
Visit: `https://yourdomain.com/test-email.php`

### Test 2: Submit a form
1. Go to your website
2. Fill out buyer or seller form
3. Submit
4. Check email within 2 minutes

### Test 3: Check logs
Look for error messages in:
- Browser console (F12)
- GoDaddy cPanel → Error Logs
- PHP error logs

## Common Errors

### "Connection failed"
- GoDaddy may be blocking SMTP
- Contact GoDaddy support

### "Authentication failed"
- Wrong email or password
- Generate new App Password

### "Could not connect to SMTP server"
- Port 587 may be blocked
- Try port 465 (SSL) instead

## Security Notes

1. **Never commit credentials to Git**
   - Keep passwords in separate config file
   - Use environment variables

2. **Use App Passwords, not regular password**
   - More secure
   - Can be revoked without changing main password

3. **Limit email sending**
   - Gmail has daily limits (500 emails/day)
   - GoDaddy may have limits too

## Success Checklist

- [ ] Renamed PHPMailer-sendmail.php to sendmail.php
- [ ] Verified Gmail credentials are correct
- [ ] Uploaded to GoDaddy
- [ ] Tested form submission
- [ ] Received email in inbox
- [ ] Email not in spam folder

## Still Not Working?

1. Run test-email.php
2. Check browser console for errors
3. Check GoDaddy error logs
4. Contact GoDaddy: "I need to send emails via Gmail SMTP on port 587"
5. Consider using SendGrid or Mailgun instead

## Next Steps

Once working:
1. Remove test files (test-email.php)
2. Remove debug logging
3. Set up email templates
4. Monitor email delivery
5. Set up email notifications for yourself
