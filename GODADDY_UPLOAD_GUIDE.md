# Upload HomeMine to GoDaddy cPanel

## ⚠️ IMPORTANT WARNING

**This static export will NOT support:**
- ❌ Form submissions (contact forms won't work)
- ❌ Email sending
- ❌ API routes
- ❌ Server-side features

**Forms will appear but won't submit data!**

If you need forms to work, use **Vercel + GoDaddy Domain** instead (see DEPLOYMENT_GODADDY.md Option 3).

---

## Files Ready for Upload

Your static site is in the `out` folder with these files:
- HTML pages
- CSS stylesheets  
- JavaScript files
- Images
- All static assets

## Step-by-Step Upload Instructions

### Step 1: Prepare Files

1. **Locate the `out` folder** in your project directory
2. **Open the folder** - you'll see files like:
   - `index.html`
   - `_next/` folder
   - `404.html`
   - Other HTML files

### Step 2: Login to GoDaddy cPanel

1. Go to https://www.godaddy.com
2. Click "Sign In"
3. Go to "My Products"
4. Find your hosting plan
5. Click "cPanel Admin"

### Step 3: Access File Manager

1. In cPanel, find "Files" section
2. Click "File Manager"
3. Navigate to `public_html` folder
4. **Delete all existing files** in public_html (if any)
   - Select all files
   - Click "Delete"
   - Confirm deletion

### Step 4: Upload Files

**Method A: Using File Manager (Recommended)**

1. Click "Upload" button in File Manager
2. Click "Select File" or drag files
3. **Upload ALL files from the `out` folder**
   - Select all files inside `out` folder
   - Upload them (this may take a few minutes)
4. Wait for upload to complete

**Method B: Using FTP (Alternative)**

1. Get FTP credentials from cPanel
2. Use FileZilla or similar FTP client
3. Connect to your server
4. Navigate to `public_html`
5. Upload all files from `out` folder

### Step 5: Set Permissions

1. In File Manager, select all uploaded files
2. Click "Permissions"
3. Set folders to `755`
4. Set files to `644`

### Step 6: Configure .htaccess (Important!)

Create a `.htaccess` file in `public_html`:

```apache
# Enable HTTPS redirect
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Handle Next.js routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L]

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### Step 7: Test Your Site

1. Open your domain in a browser (e.g., https://yourdomain.com)
2. Check if the homepage loads
3. Navigate through different pages
4. **Note: Forms will NOT work!**

---

## File Structure in public_html

After upload, your structure should look like:

```
public_html/
├── index.html
├── 404.html
├── get-started.html
├── lead-form.html
├── sell.html
├── thank-you.html
├── privacy.html
├── terms.html
├── _next/
│   ├── static/
│   └── ...
├── robots.txt
├── sitemap.xml
└── .htaccess
```

---

## Making Forms Work (Required!)

Since static export doesn't support API routes, you need to use a third-party form service:

### Option 1: Formspree (Easiest)

1. Go to https://formspree.io
2. Create free account
3. Create a new form
4. Get your form endpoint
5. Update form action in your code
6. Rebuild and reupload

### Option 2: Google Forms

1. Create a Google Form
2. Embed it in your site
3. Collect responses in Google Sheets

### Option 3: Use Vercel Instead (BEST)

Deploy to Vercel and point your GoDaddy domain to it:
- All features work
- Forms work
- Emails work
- No server management

See `DEPLOYMENT_GODADDY.md` Option 3 for instructions.

---

## Troubleshooting

**Site not loading?**
- Check if files are in `public_html` (not in a subfolder)
- Verify file permissions (755 for folders, 644 for files)
- Clear browser cache

**Images not showing?**
- Check image paths
- Verify images uploaded correctly
- Check browser console for errors

**Pages showing 404?**
- Add `.htaccess` file with rewrite rules
- Check file names match routes

**Forms not working?**
- This is expected with static export
- Use Formspree or deploy to Vercel instead

---

## Updating Your Site

To update content:

1. Make changes locally
2. Run `npm run build`
3. Delete old files in `public_html`
4. Upload new files from `out` folder

---

## Better Alternative: Vercel + GoDaddy Domain

Instead of uploading to cPanel, consider:

1. Deploy to Vercel (free, 5 minutes)
2. Point your GoDaddy domain to Vercel
3. Get all features working (forms, emails, etc.)
4. Automatic deployments on code changes

**This is the recommended approach!**

See `DEPLOYMENT_VERCEL.md` for full instructions.

---

## Need Help?

- GoDaddy Support: https://www.godaddy.com/help
- cPanel Documentation: https://docs.cpanel.net/
- Formspree: https://formspree.io/
