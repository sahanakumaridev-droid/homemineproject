# GoDaddy Email Setup Guide

## Overview
Since GoDaddy cPanel shared hosting doesn't support Node.js API routes, we're using PHP's built-in `mail()` function to send emails.

## Setup Steps

### 1. Upload Files to GoDaddy
After building your Next.js app, upload these files to your cPanel:
- Upload the entire `out/` folder contents to `public_html/`
- Upload `public/sendmail.php` to `public_html/sendmail.php`

### 2. Configure Email Address
Edit `public/sendmail.php` and update line 31:
```php
$to = 'your-email@example.com'; // Change this to your email
```

### 3. Set Up cPanel Email (Optional but Recommended)
For better email delivery:
1. Log into GoDaddy cPanel
2. Go to "Email Accounts"
3. Create an email like `noreply@yourdomain.com`
4. This ensures emails come from your domain

### 4. Update Your Forms
Your forms are already configured to use the PHP endpoint. They will automatically detect if they're on production and use `/sendmail.php` instead of the Node.js API routes.

## How It Works

### Form Submission Flow:
1. User fills out form on your website
2. Form submits data to `/sendmail.php`
3. PHP script receives JSON data
4. PHP formats the data into HTML email
5. PHP sends email using GoDaddy's mail server
6. User receives success/error response

### API Endpoint:
```
POST /sendmail.php
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "zipCode": "12345",
  ...other form fields
}
```

## Testing

### Test Locally:
You can't test PHP locally unless you have PHP installed. To test:
1. Upload to GoDaddy
2. Submit a test form
3. Check your email inbox

### Test on GoDaddy:
1. Go to your website
2. Fill out the buyer or seller form
3. Submit the form
4. Check your email (also check spam folder)

## Troubleshooting

### Emails Not Arriving:
1. **Check spam folder** - GoDaddy emails often go to spam
2. **Verify email address** - Make sure the `$to` address in `sendmail.php` is correct
3. **Check PHP errors** - Add this to top of `sendmail.php`:
   ```php
   error_reporting(E_ALL);
   ini_set('display_errors', 1);
   ```
4. **Check cPanel email logs** - Go to cPanel → Email Deliverability

### 500 Error:
- Check file permissions: `sendmail.php` should be 644
- Check PHP version: Should be 7.4 or higher
- Check error logs in cPanel

### CORS Errors:
The PHP script includes CORS headers, but if you still have issues:
1. Make sure the file is at `/sendmail.php` (not in a subdirectory)
2. Check that your domain is correctly configured

## Email Delivery Best Practices

### To Avoid Spam:
1. Set up SPF records in GoDaddy DNS
2. Use a domain email (not Gmail) as sender
3. Keep email content professional
4. Don't send too many emails too quickly

### SPF Record Setup:
1. Go to GoDaddy DNS Management
2. Add TXT record:
   - Name: `@`
   - Value: `v=spf1 include:secureserver.net ~all`

## Alternative: Using Gmail SMTP (Advanced)

If PHP mail doesn't work well, you can use PHPMailer with Gmail SMTP:

1. Install PHPMailer via Composer (if available on your hosting)
2. Use Gmail App Password
3. Configure SMTP settings

This is more complex but provides better deliverability.

## Files Modified

- `public/sendmail.php` - New PHP email handler
- Forms automatically detect production environment

## Support

If you continue having issues:
1. Contact GoDaddy support about email sending
2. Ask them to check if `mail()` function is enabled
3. Request email delivery logs
