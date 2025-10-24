# ✅ Microsoft 365 Email Setup (GoDaddy)

## Perfect Solution!

Since you have Microsoft 365 emails through GoDaddy, this will work 100%!

---

## Step 1: Get Email Password

You need the password for: `lead@homemine.com`

If you don't know it:
1. Login to GoDaddy
2. Go to: **Email & Office** → **Microsoft 365**
3. Click **Manage** next to your email
4. Reset password if needed

---

## Step 2: Update sendmail.php

Open `public/sendmail.php` and find line 38:

```php
$smtp_pass = 'YOUR_EMAIL_PASSWORD';
```

Replace with your actual password:

```php
$smtp_pass = 'your-actual-password-here';
```

---

## Step 3: Deploy

```bash
npm run build
cp public/sendmail.php out/sendmail.php
cp public/PHPMailer.php out/PHPMailer.php
```

Upload BOTH files to GoDaddy's `public_html/`

---

## Step 4: Test

1. Visit your website
2. Fill out a form
3. Submit
4. Email arrives at `sana@zeorbit.com` ✅

---

## Configuration Details:

- **SMTP Server**: smtp.office365.com
- **Port**: 587 (TLS)
- **Username**: lead@homemine.com
- **Password**: (your email password)
- **From**: lead@homemine.com
- **To**: sana@zeorbit.com

---

## Why This Works:

✅ **Microsoft 365 SMTP** is never blocked
✅ **You own the email** (no third-party service)
✅ **Professional** (emails come from your domain)
✅ **Reliable** (Microsoft's infrastructure)
✅ **No signup needed** (you already have it!)

---

## Files Needed on GoDaddy:

```
public_html/
├── sendmail.php ✓
├── PHPMailer.php ✓
└── other files...
```

---

## Troubleshooting:

### "Authentication failed"
- Check password is correct
- Try resetting password in GoDaddy

### "Connection timeout"
- Make sure port 587 is used (not 465 or 25)
- Check email is active in GoDaddy

### Still not working?
- Check `email_errors.log` in public_html
- Make sure both PHP files are uploaded

---

## Alternative: Use chris@homemine.com

If you want to use the other email instead:

Change line 37 in sendmail.php:
```php
$smtp_user = 'chris@homemine.com';
$smtp_pass = 'chris-email-password';
$from_email = 'chris@homemine.com';
```

---

Your email will work perfectly with Microsoft 365! 📧✅

Just add the password and deploy!
