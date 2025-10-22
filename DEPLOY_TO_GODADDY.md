# Deploy to GoDaddy cPanel - Complete Guide

## Prerequisites
- GoDaddy cPanel hosting account
- FTP/File Manager access
- Your domain configured

## Step 1: Build Your Next.js App

```bash
# Install dependencies
npm install

# Build for production (static export)
npm run build
```

This creates an `out/` folder with your static site.

## Step 2: Upload Files to GoDaddy

### Option A: Using File Manager (Easier)
1. Log into GoDaddy cPanel
2. Open "File Manager"
3. Navigate to `public_html/`
4. Delete any existing files (backup first!)
5. Upload all files from your `out/` folder
6. Upload `public/sendmail.php` to `public_html/sendmail.php`

### Option B: Using FTP (Faster for large sites)
1. Use FileZilla or any FTP client
2. Connect to your GoDaddy FTP:
   - Host: ftp.yourdomain.com
   - Username: Your cPanel username
   - Password: Your cPanel password
3. Upload `out/` folder contents to `/public_html/`
4. Upload `public/sendmail.php` to `/public_html/sendmail.php`

## Step 3: Configure Email

### Edit sendmail.php
1. Open `public_html/sendmail.php` in cPanel File Manager
2. Find line 31:
   ```php
   $to = 'sahanakumaridev@gmail.com';
   ```
3. Change to your email address
4. Save the file

### Set File Permissions
1. Right-click `sendmail.php` in File Manager
2. Click "Change Permissions"
3. Set to `644` (Owner: Read+Write, Group: Read, World: Read)

## Step 4: Test Email Functionality

1. Visit your website
2. Fill out a form (buyer or seller)
3. Submit the form
4. Check your email inbox (and spam folder!)

### If emails don't arrive:
1. Check spam/junk folder
2. Verify email address in `sendmail.php`
3. Check cPanel → Email Deliverability
4. Contact GoDaddy support to ensure `mail()` function is enabled

## Step 5: Set Up Domain Email (Optional but Recommended)

For better email delivery:

1. Go to cPanel → Email Accounts
2. Create email: `noreply@yourdomain.com`
3. Edit `sendmail.php` line 119:
   ```php
   $headers .= "From: HomeMine <noreply@yourdomain.com>\r\n";
   ```

## Step 6: Configure SPF Record (Prevent Spam)

1. Go to GoDaddy DNS Management
2. Add TXT record:
   - Type: TXT
   - Name: `@`
   - Value: `v=spf1 include:secureserver.net ~all`
   - TTL: 1 Hour

## File Structure on GoDaddy

```
public_html/
├── sendmail.php          ← Email handler (IMPORTANT!)
├── index.html            ← Homepage
├── _next/                ← Next.js assets
├── sell/
│   └── index.html
├── lead-form/
│   └── index.html
├── thank-you/
│   └── index.html
└── ... (other pages)
```

## Troubleshooting

### Forms not submitting:
- Check browser console for errors
- Verify `sendmail.php` exists at root level
- Check file permissions (should be 644)

### 500 Internal Server Error:
- Check PHP error logs in cPanel
- Verify PHP version is 7.4 or higher
- Check `sendmail.php` syntax

### Emails going to spam:
- Set up SPF record (see Step 6)
- Use domain email instead of Gmail
- Contact GoDaddy to check email reputation

### CORS errors:
- Ensure `sendmail.php` is at `/public_html/sendmail.php`
- Check that CORS headers are in the PHP file

## Important Notes

1. **Forms automatically detect production**: Your forms will use `/sendmail.php` on GoDaddy and `/api/submit-lead` locally
2. **No Node.js needed**: Everything runs as static HTML + PHP
3. **Email limits**: GoDaddy may limit emails per hour (usually 250-500)
4. **Backup regularly**: Always keep a backup of your site

## Testing Checklist

- [ ] Website loads correctly
- [ ] All pages are accessible
- [ ] Forms submit without errors
- [ ] Emails arrive in inbox
- [ ] Google Maps autocomplete works (if API key is set)
- [ ] Mobile responsive design works
- [ ] All images load properly

## Support

If you need help:
1. Check GoDaddy cPanel error logs
2. Contact GoDaddy support about email issues
3. Review `GODADDY_EMAIL_SETUP.md` for detailed email setup

## Next Steps

After deployment:
1. Test all forms thoroughly
2. Monitor email delivery
3. Set up Google Analytics (if needed)
4. Configure SSL certificate (should be automatic with GoDaddy)
5. Submit sitemap to Google Search Console
