# Email Troubleshooting Guide for GoDaddy

## Quick Diagnosis

You're getting a success response but not receiving emails. This is common with GoDaddy. Here's how to fix it:

## Step 1: Test Email Functionality

1. Upload `public/test-email.php` to your server at `public_html/test-email.php`
2. Visit: `https://yourdomain.com/test-email.php`
3. Check the results and your email inbox (including spam)

## Step 2: Common Issues & Solutions

### Issue 1: Emails Going to Spam
**Solution:**
- Check your spam/junk folder
- Add your domain email to contacts
- Set up SPF record (see below)

### Issue 2: GoDaddy Blocking Emails
**Solution:**
- GoDaddy may block emails from `noreply@yourdomain.com` if the email doesn't exist
- Create the email account in cPanel:
  1. Go to cPanel → Email Accounts
  2. Create: `noreply@yourdomain.com`
  3. Set a password
  4. Update sendmail.php to use this email

### Issue 3: Gmail Blocking Emails
**Solution:**
If sending TO Gmail (sahanakumaridev@gmail.com):
- Gmail may block emails from unknown servers
- Try sending to a different email provider first (Yahoo, Outlook, etc.)
- Set up proper email authentication (SPF, DKIM)

### Issue 4: PHP mail() Disabled
**Solution:**
- Contact GoDaddy support
- Ask: "Is the PHP mail() function enabled on my hosting account?"
- They may need to enable it

## Step 3: Set Up SPF Record

1. Log into GoDaddy
2. Go to DNS Management
3. Add TXT Record:
   - **Type:** TXT
   - **Name:** @
   - **Value:** `v=spf1 include:secureserver.net ~all`
   - **TTL:** 1 Hour
4. Save and wait 1-2 hours for propagation

## Step 4: Create Domain Email Account

1. Go to cPanel → Email Accounts
2. Click "Create"
3. Email: `noreply`
4. Domain: `yourdomain.com`
5. Password: Create a strong password
6. Mailbox Quota: 250 MB (minimum)
7. Click "Create"

## Step 5: Update sendmail.php

After creating the email account, update line 119 in sendmail.php:

```php
// Change from:
$headers[] = "From: HomeMine <noreply@" . $_SERVER['HTTP_HOST'] . ">";

// To:
$headers[] = "From: HomeMine <noreply@yourdomain.com>";
```

## Step 6: Alternative Solutions

### Option A: Use sendmail-alternative.php
This is a simpler version that may work better:

1. Rename `sendmail.php` to `sendmail-backup.php`
2. Rename `sendmail-alternative.php` to `sendmail.php`
3. Test again

### Option B: Use PHPMailer with SMTP
For more reliable delivery, use PHPMailer with Gmail SMTP:

1. Download PHPMailer
2. Configure with Gmail App Password
3. Use SMTP instead of PHP mail()

See: `PHPMAILER_SETUP.md` (create if needed)

## Step 7: Check Email Logs

### In cPanel:
1. Go to "Email Deliverability"
2. Check for any issues
3. Look at "Track Delivery"

### Check your log file:
1. Look for `email_log.txt` in your public_html folder
2. This shows what's happening when emails are sent

## Step 8: Contact GoDaddy Support

If nothing works, contact GoDaddy with these questions:

1. "Is PHP mail() function enabled on my account?"
2. "Can you check the email delivery logs for my domain?"
3. "Are there any restrictions on sending emails from PHP?"
4. "Do I need to configure anything special for email delivery?"

## Testing Checklist

- [ ] Checked spam/junk folder
- [ ] Waited 10-15 minutes for email
- [ ] Ran test-email.php script
- [ ] Created noreply@yourdomain.com email account
- [ ] Set up SPF record
- [ ] Tried sending to different email address
- [ ] Checked email_log.txt file
- [ ] Contacted GoDaddy support

## Quick Fixes to Try Now

### Fix 1: Update sendmail.php with better headers
Already done in the updated version!

### Fix 2: Try sending to a different email
Change the email in sendmail.php line 36 to:
- Your personal email (not Gmail)
- A Yahoo or Outlook email
- Another email provider

### Fix 3: Simplify the email
The HTML email might be blocked. The alternative version sends plain text which is more reliable.

## Expected Behavior

✅ **Working:**
- Form submits successfully
- Success message appears
- Email arrives within 1-5 minutes
- Email is in inbox (not spam)

❌ **Not Working:**
- Form submits but no email
- Email goes to spam
- Email delayed by hours
- Email never arrives

## Debug Information

When you run test-email.php, you should see:
- ✅ mail() function is available
- ✅ PHP Version 7.4 or higher
- ✅ mail() function returned TRUE
- Server information

If you see ❌ on any of these, that's your problem!

## Still Not Working?

1. Check `email_log.txt` in your public_html folder
2. Check `email_debug.txt` if using alternative version
3. Try the test-email.php script
4. Contact GoDaddy support with the test results
5. Consider using a third-party email service (SendGrid, Mailgun, etc.)

## Alternative: Use a Third-Party Email Service

If GoDaddy email continues to be unreliable, consider:
- **SendGrid** (Free tier: 100 emails/day)
- **Mailgun** (Free tier: 5,000 emails/month)
- **Amazon SES** (Very cheap, reliable)

These require more setup but are much more reliable than PHP mail().
