# Fix 500 Internal Server Error on GoDaddy

## Quick Fix Steps:

### 1. Rebuild with new sendmail.php
```bash
npm run build
cp public/sendmail.php out/sendmail.php
```

### 2. Check File Permissions on GoDaddy
- Login to cPanel
- Go to File Manager
- Find `sendmail.php`
- Right-click → Change Permissions
- Set to **644** (rw-r--r--)

### 3. Check PHP Version
- In cPanel, go to "Select PHP Version"
- Make sure it's PHP 7.4 or higher
- Enable these extensions:
  - json
  - mbstring
  - mail

### 4. Check Error Log
- In File Manager, look for `email_errors.log`
- Download and check for specific errors

### 5. Test with Simple PHP File
Create `test.php` in public_html:
```php
<?php
phpinfo();
?>
```
Visit: `https://yourdomain.com/test.php`
- If this works, PHP is working
- If this fails, contact GoDaddy support

### 6. Common Causes of 500 Error:

**A. Wrong File Permissions**
- sendmail.php should be 644
- If 777, change to 644

**B. PHP Syntax Error**
- Check email_errors.log
- Look for "Parse error" or "Fatal error"

**C. .htaccess Issue**
- Temporarily rename .htaccess to .htaccess.bak
- Test if site works
- If yes, there's an .htaccess problem

**D. PHP Version Too Old**
- Needs PHP 7.4+
- Check in cPanel → Select PHP Version

**E. Missing PHP Extensions**
- Enable json, mbstring in cPanel

### 7. Alternative: Use Contact Form 7 or WPForms
If PHP mail() doesn't work, GoDaddy might have it disabled.
Contact GoDaddy support to enable it.

### 8. Test Email Separately
Create `test-email.php`:
```php
<?php
$to = 'sana@zeorbit.com';
$subject = 'Test from GoDaddy';
$message = 'This is a test email';
$headers = 'From: noreply@' . $_SERVER['HTTP_HOST'];

if (mail($to, $subject, $message, $headers)) {
    echo 'SUCCESS: Email sent!';
} else {
    echo 'ERROR: Email failed!';
}
?>
```

Visit: `https://yourdomain.com/test-email.php`

### 9. Check Server Error Log
In cPanel:
- Go to "Errors" or "Error Log"
- Look for recent 500 errors
- Note the exact error message

### 10. Contact GoDaddy Support
If nothing works, contact GoDaddy with:
- "500 error when accessing sendmail.php"
- "Need PHP mail() function enabled"
- "Check server error logs for my domain"

---

## After Fixing:

1. Clear browser cache
2. Test form submission
3. Check email inbox
4. Verify email_errors.log shows success

Your sendmail.php is now simplified and should work on GoDaddy!
