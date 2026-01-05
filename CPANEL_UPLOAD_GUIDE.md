# 📤 Step-by-Step: Upload HomeMine to GoDaddy cPanel

## 🎯 **What You Need to Do**
Upload ALL files from your `out/` folder to GoDaddy's `public_html/` directory.

---

## 📋 **Step 1: Access GoDaddy cPanel**

### 1.1 Login to GoDaddy
1. Go to **https://godaddy.com**
2. Click **"Sign In"** (top right)
3. Enter your GoDaddy username and password

### 1.2 Find Your Hosting
1. Click **"My Products"** in the top menu
2. Look for **"Web Hosting"** section
3. Click **"Manage"** next to your hosting plan

### 1.3 Open cPanel
1. Look for **"cPanel Admin"** button
2. Click it to open cPanel dashboard

---

## 📁 **Step 2: Open File Manager**

### 2.1 Find File Manager
1. In cPanel dashboard, look for **"Files"** section
2. Click **"File Manager"** icon
3. A new window/tab will open

### 2.2 Navigate to public_html
1. You'll see a folder list on the left
2. Click on **"public_html"** folder
3. This is where your website files go

---

## 🗑️ **Step 3: Clean public_html (IMPORTANT!)**

### 3.1 Select All Existing Files
1. In the `public_html` folder, you might see files like:
   - `index.html`
   - `cgi-bin/` folder
   - Other files
2. **Select ALL files** (Ctrl+A or Cmd+A)
3. **EXCEPT**: Keep the `cgi-bin/` folder if it exists

### 3.2 Delete Old Files
1. Right-click on selected files
2. Choose **"Delete"**
3. Confirm deletion
4. Now `public_html` should be empty (except maybe `cgi-bin/`)

---

## 📤 **Step 4: Upload Your Website Files**

### 4.1 Upload Method 1: Drag & Drop (Easiest)
1. Open your computer's file explorer
2. Navigate to your project folder
3. Open the **`out/`** folder
4. **Select ALL files and folders** inside `out/`:
   ```
   ✅ _next/ (folder)
   ✅ images/ (folder)
   ✅ index.html
   ✅ sell.html
   ✅ lead-form.html
   ✅ get-started.html
   ✅ privacy.html
   ✅ terms.html
   ✅ thank-you.html
   ✅ 404.html
   ✅ sendmail.php
   ✅ PHPMailer.php
   ✅ robots.txt
   ✅ sitemap.xml
   ✅ All other files
   ```
5. **Drag and drop** all these files into the cPanel File Manager `public_html` window

### 4.2 Upload Method 2: Upload Button
1. In File Manager, click **"Upload"** button (top toolbar)
2. Click **"Select File"** or drag files to upload area
3. Select ALL files from your `out/` folder
4. Wait for upload to complete
5. Click **"Go Back to..."** to return to File Manager

---

## ⚙️ **Step 5: Configure Email (CRITICAL!)**

### 5.1 Edit sendmail.php
1. In File Manager, find **`sendmail.php`**
2. Right-click on it → **"Edit"**
3. Find line 38 (around line 38):
   ```php
   $smtp_pass = 'YOUR_EMAIL_PASSWORD_HERE';
   ```
4. Replace `YOUR_EMAIL_PASSWORD_HERE` with your actual `lead@homemine.com` password
5. Click **"Save Changes"**

### 5.2 Get Your Email Password
If you don't know the password for `lead@homemine.com`:
1. Go back to GoDaddy main dashboard
2. Find **"Email & Office"** → **"Microsoft 365"**
3. Look for password or reset it

---

## ✅ **Step 6: Verify Upload**

### 6.1 Check File Structure
Your `public_html` should now look like this:
```
public_html/
├── _next/ (folder with website assets)
├── images/ (folder with images)
├── index.html (your homepage)
├── sell.html
├── lead-form.html
├── get-started.html
├── privacy.html
├── terms.html
├── thank-you.html
├── 404.html
├── sendmail.php (email handler)
├── PHPMailer.php (email library)
├── robots.txt
├── sitemap.xml
└── other files...
```

### 6.2 Set File Permissions (if needed)
1. Select **`sendmail.php`**
2. Right-click → **"Permissions"**
3. Set to **755** or **644**
4. Click **"Change Permissions"**

---

## 🌐 **Step 7: Test Your Website**

### 7.1 Visit Your Domain
1. Open a new browser tab
2. Go to your domain (e.g., `https://homemine.com`)
3. You should see your HomeMine website!

### 7.2 Test Forms
1. Try the **"Buy"** or **"Sell"** forms
2. Fill out the form completely
3. Submit it
4. Check `chris@homemine.com` for the email

---

## 🚨 **Common Issues & Solutions**

### Issue 1: "Index of /" page shows
**Solution**: Make sure `index.html` is in the root of `public_html`

### Issue 2: Forms don't send emails
**Solution**: 
1. Check `sendmail.php` has the correct password
2. Make sure file permissions are set correctly

### Issue 3: Images don't load
**Solution**: Make sure the `_next/` and `images/` folders uploaded correctly

### Issue 4: 404 errors
**Solution**: Make sure all `.html` files are in the root of `public_html`

---

## 📞 **Need Help?**

If you get stuck:
1. **Double-check**: All files from `out/` are in `public_html/`
2. **Email password**: Make sure it's correct in `sendmail.php`
3. **Wait**: Sometimes it takes 5-10 minutes for changes to show

---

## 🎉 **Success Checklist**

✅ Logged into GoDaddy cPanel  
✅ Opened File Manager  
✅ Cleaned out `public_html` folder  
✅ Uploaded ALL files from `out/` folder  
✅ Edited `sendmail.php` with email password  
✅ Visited domain - website loads  
✅ Tested contact forms - emails received  

**You're LIVE! 🚀**