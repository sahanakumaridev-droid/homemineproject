# Email Sending Checklist for GoDaddy

## ✅ Pre-Deployment Checklist

### 1. Verify sendmail.php Configuration
- [x] Email recipient set to: `sana@zeorbit.com`
- [x] From email uses your domain: `noreply@yourdomain.com`
- [x] Reply-To set to customer's email
- [x] HTML email template included
- [x] Error logging enabled

### 2. Build and Prepare Files
```bash
# Build the app
npm run build

# Copy sendmail.php to out folder
cp public/sendmail.php out/sendmail.php

# Verify sendmail.php exists in out/
ls out/sendmail.php
```

### 3. Upload to GoDaddy
- [ ] Login to GoDaddy cPanel
- [ ] Open File Manager
- [ ] Navigate to `public_html/`
- [ ] Upload ALL files from `out/` folder
- [ ] Verify `sendmail.php` is in root of `public_html/`

### 4. Set Permissions
- [ ] Right-click `sendmail.php`
- [ ] Change permissions to `644` or `755`

### 5. Test Email Sending
- [ ] Visit your live site
- [ ] Fill out a form completely
- [ ] Submit the form
- [ ] Check for success message
- [ ] Check email inbox (sana@zeorbit.com)
- [ ] Check spam folder if not received

---

## 🔍 Troubleshooting

### Email Not Received?

1. **Check error log**:
   - Go to File Manager
   - Look for `public_html/email_errors.log`
   - Check for PHP errors

2. **Verify PHP mail() is enabled**:
   - Contact GoDaddy support
   - Ask if `mail()` function is enabled
   - Some shared hosting disables it

3. **Check spam folder**:
   - Emails from PHP mail() often go to spam
   - Add sender to safe list

4. **Verify From address**:
   - Must be from your domain
   - Example: `noreply@homemine.com`
   - NOT: `noreply@gmail.com`

5. **Test with simple email**:
   Create `test-email.php` in `public_html/`:
   ```php
   <?php
   $to = 'sana@zeorbit.com';
   $subject = 'Test Email';
   $message = 'This is a test email from GoDaddy';
   $headers = 'From: noreply@' . $_SERVER['HTTP_HOST'];
   
   if (mail($to, $subject, $message, $headers)) {
       echo 'Email sent successfully!';
   } else {
       echo 'Email failed to send.';
   }
   ?>
   ```
   Visit: `https://yourdomain.com/test-email.php`

---

## 📧 Email Will Work If:

✅ PHP version is 7.4 or higher
✅ `mail()` function is enabled on GoDaddy
✅ `sendmail.php` has correct permissions (644 or 755)
✅ From address uses your domain
✅ Form data is valid (email, name, phone)
✅ No PHP errors in error log

---

## 🚨 Common Issues

### Issue: "405 Method Not Allowed"
**Solution**: Make sure you're accessing the production site, not localhost

### Issue: "500 Internal Server Error"
**Solution**: 
- Check PHP syntax errors
- Verify file permissions
- Check error log

### Issue: Email goes to spam
**Solution**:
- Add SPF record to DNS
- Use domain email for From address
- Contact GoDaddy to configure email properly

### Issue: No error but no email
**Solution**:
- GoDaddy may have email limits
- Contact GoDaddy support
- Consider using SMTP instead of mail()

---

## 📝 What Happens When Form Submits:

1. User fills form on website
2. JavaScript sends POST request to `/sendmail.php`
3. PHP receives and validates data
4. PHP builds HTML email
5. PHP calls `mail()` function
6. GoDaddy server sends email
7. Email arrives at `sana@zeorbit.com`
8. Success response sent to browser

---

## ✅ Final Verification

After deployment, test:
- [ ] Form loads correctly
- [ ] All fields work
- [ ] Submit button works
- [ ] Success message appears
- [ ] Email received at sana@zeorbit.com
- [ ] Email contains all form data
- [ ] Reply-To is customer's email
- [ ] No errors in browser console
- [ ] No errors in email_errors.log

---

## 🎯 Expected Result

When everything works:
1. User submits form
2. Sees: "Thank you! Your submission has been received."
3. Redirected to thank you page
4. Email arrives within 1-5 minutes
5. Email is formatted nicely with all data
6. You can reply directly to customer

---

**Your sendmail.php is ready for GoDaddy! 🚀**
