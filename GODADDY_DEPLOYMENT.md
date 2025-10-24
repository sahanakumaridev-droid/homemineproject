# GoDaddy Deployment Guide for HomeMine

Complete step-by-step guide to deploy your Next.js site to GoDaddy hosting.

---

## Prerequisites

- GoDaddy hosting account with cPanel access
- FTP/File Manager access
- Your domain configured

---

## Step 1: Build Your Next.js App

Run this command in your project folder:

```bash
npm run build
```

This creates an `out/` folder with static HTML/CSS/JS files.

---

## Step 2: Prepare Files for Upload

1. **Copy sendmail.php to out folder**:
   ```bash
   cp public/sendmail.php out/sendmail.php
   ```

2. **Your `out/` folder should now contain**:
   - `index.html`
   - `_next/` folder
   - `sendmail.php` ← Important!
   - Other HTML files (404.html, etc.)

---

## Step 3: Upload to GoDaddy

### Option A: Using File Manager (Easier)

1. **Login to GoDaddy cPanel**
   - Go to your GoDaddy account
   - Click "cPanel" or "Manage Hosting"

2. **Open File Manager**
   - Find "File Manager" in cPanel
   - Navigate to `public_html/` folder

3. **Clear existing files** (if any)
   - Select all files in `public_html/`
   - Delete them (backup first if needed)

4. **Upload your files**
   - Click "Upload" button
   - Select ALL files from your `out/` folder
   - Wait for upload to complete

5. **Verify structure**:
   ```
   public_html/
   ├── index.html
   ├── sendmail.php
   ├── _next/
   ├── favicon.svg
   └── other files...
   ```

### Option B: Using FTP (FileZilla)

1. **Get FTP credentials from GoDaddy**
   - Host: ftp.yourdomain.com
   - Username: Your cPanel username
   - Password: Your cPanel password

2. **Connect with FileZilla**
   - Open FileZilla
   - Enter FTP details
   - Connect

3. **Upload files**
   - Navigate to `public_html/` on remote
   - Select all files from `out/` folder locally
   - Drag and drop to upload

---

## Step 4: Set File Permissions

1. **In File Manager or FTP**:
   - Right-click `sendmail.php`
   - Set permissions to `644` or `755`
   - This allows PHP to execute

---

## Step 5: Configure Email (Important!)

Edit `sendmail.php` on the server:

1. **Open sendmail.php in File Manager**
2. **Update email address**:
   ```php
   $to_email = 'your-actual-email@domain.com'; // Change this!
   ```
3. **Save the file**

---

## Step 6: Test Your Site

1. **Visit your domain**: `https://yourdomain.com`
2. **Test the forms**:
   - Go to `/lead-form` or `/sell`
   - Fill out and submit a form
   - Check your email for the lead notification

3. **Check for errors**:
   - If email doesn't arrive, check `public_html/email_errors.log`
   - View in File Manager

---

## Step 7: Add .htaccess (Optional but Recommended)

Create `.htaccess` file in `public_html/`:

```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove .html extension
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L,QSA]

# Custom error pages
ErrorDocument 404 /404.html

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## Quick Deployment Script

Create `deploy-godaddy.sh`:

```bash
#!/bin/bash

echo "🚀 Building Next.js app..."
npm run build

echo "📋 Copying sendmail.php..."
cp public/sendmail.php out/sendmail.php

echo "✅ Build complete! Files ready in 'out/' folder"
echo ""
echo "📤 Next steps:"
echo "1. Login to GoDaddy cPanel"
echo "2. Open File Manager"
echo "3. Go to public_html/"
echo "4. Upload all files from 'out/' folder"
echo "5. Set sendmail.php permissions to 644"
echo "6. Update email address in sendmail.php"
echo ""
echo "🌐 Your site will be live at: https://yourdomain.com"
```

Run it:
```bash
chmod +x deploy-godaddy.sh
./deploy-godaddy.sh
```

---

## Troubleshooting

### Forms not submitting
- Check `sendmail.php` exists in `public_html/`
- Check file permissions (should be 644 or 755)
- Check `email_errors.log` for PHP errors

### Email not received
- Verify `$to_email` in `sendmail.php`
- Check spam folder
- GoDaddy may have email limits (check with support)

### 404 errors
- Make sure all files from `out/` are uploaded
- Check `.htaccess` configuration
- Verify `index.html` exists

### Images not loading
- Check `_next/` folder uploaded correctly
- Verify file paths are correct
- Check browser console for errors

---

## Update/Redeploy

When you make changes:

1. Run `npm run build`
2. Copy `sendmail.php` to `out/`
3. Upload changed files to GoDaddy
4. Clear browser cache

---

## Important Notes

✅ **Always backup** before uploading new files
✅ **Test locally** before deploying
✅ **Keep sendmail.php** updated with correct email
✅ **Monitor email_errors.log** for issues
✅ **Use HTTPS** for security (GoDaddy provides free SSL)

---

## Support

If you encounter issues:
1. Check GoDaddy's PHP version (should be 7.4+)
2. Contact GoDaddy support for server-specific issues
3. Check browser console for JavaScript errors
4. Review `email_errors.log` for PHP errors

---

Your site is now live on GoDaddy! 🎉
