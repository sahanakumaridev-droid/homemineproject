# Deploy to GoDaddy - Final Steps

## Current Status:
✅ Code is correct  
✅ Email format: HTML (gradient + table)  
✅ From: sahanakumaridev@gmail.com  
✅ To: sana@zeorbit.com  
❌ Old files still on GoDaddy server  

## The Problem:
There are OLD PHP files on your GoDaddy server that need to be deleted.

## Solution - Deploy Fresh:

### Step 1: Delete Everything on GoDaddy
1. Go to cPanel File Manager
2. Navigate to: `public_html/homemine.com`
3. **Select ALL files and folders**
4. Click "Delete"
5. Confirm deletion

### Step 2: Upload Fresh Files
1. Go to your computer's `out/` folder
2. Select ALL files inside
3. Upload to: `public_html/homemine.com`
4. Wait for upload to complete

### Step 3: Set Permissions
1. Find `sendmail.php`
2. Right-click → Change Permissions
3. Set to: 644
4. Click "Change Permissions"

### Step 4: Test
1. Visit: https://homemine.com
2. Submit a test form
3. Check email at: sana@zeorbit.com

## What You Should Get:

```
From: sahanakumaridev@gmail.com
To: sana@zeorbit.com
Format: HTML (gradient header + table)
Badge: BUYER LEAD or SELLER LEAD
```

## If Still Goes to Spam:

This is NORMAL for Gmail. Do this:

1. **Mark as "Not Spam"** (3-4 times)
2. **Add to contacts:** sahanakumaridev@gmail.com
3. **Create Gmail filter:**
   - Search: `from:sahanakumaridev@gmail.com`
   - Create filter
   - Check: Never send to Spam
   - Save

After this, emails will go to inbox.

## Files in out/ folder:
- sendmail.php (Gmail SMTP)
- index.html
- All pages and assets
- NO old PHP files

## Important:
The text version you saw was from an OLD file on the server.
Once you delete everything and upload fresh, you'll get the HTML version.
