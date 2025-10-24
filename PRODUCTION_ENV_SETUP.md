# ✅ Production .env Configuration

## Easy Setup - All Configuration in .env File!

---

## Step 1: Get Email Password

1. Login to GoDaddy
2. Go to: **Email & Office** → **Microsoft 365**
3. Find `lead@homemine.com`
4. Get or reset the password

---

## Step 2: Update .env File

Open `public/.env` and update line 8:

```env
SMTP_PASS=YOUR_EMAIL_PASSWORD_HERE
```

Replace with your actual password:

```env
SMTP_PASS=your-actual-password
```

---

## Step 3: Deploy to GoDaddy

```bash
# Build
npm run build

# Copy files
cp public/sendmail.php out/sendmail.php
cp public/PHPMailer.php out/PHPMailer.php
cp public/.env out/.env
```

Upload these files to GoDaddy's `public_html/`:
- ✅ `sendmail.php`
- ✅ `PHPMailer.php`
- ✅ `.env` ← Important!

---

## File Structure on GoDaddy:

```
public_html/
├── index.html
├── sendmail.php
├── PHPMailer.php
├── .env           ← Configuration file
├── _next/
└── other files...
```

---

## Configuration Details:

### Current Settings (in .env):

```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=lead@homemine.com
SMTP_PASS=(your password)

EMAIL_FROM=lead@homemine.com
EMAIL_FROM_NAME=HomeMine Real Estate
EMAIL_TO=chris@homemine.com
```

### What This Means:

- **Sends From**: lead@homemine.com
- **Sends To**: chris@homemine.com
- **Uses**: Microsoft 365 SMTP
- **Reply-To**: Customer's email (automatic)

---

## Change Email Recipients

Want to change who receives leads? Just edit `.env`:

```env
# Send to multiple emails (comma-separated)
EMAIL_TO=chris@homemine.com,lead@homemine.com

# Or send to different email
EMAIL_TO=sana@zeorbit.com
```

---

## Security

The `.env` file is:
- ✅ Server-side only (not accessible from browser)
- ✅ Not in JavaScript
- ✅ Secure on GoDaddy
- ⚠️ Don't commit to Git (already in .gitignore)

---

## Testing

### Test Localhost:
```bash
npm run dev
# Uses .env.local (Gmail SMTP)
# Sends to sana@zeorbit.com
```

### Test Production:
```bash
# After deploying to GoDaddy
# Visit https://homemine.com
# Uses .env (Microsoft 365 SMTP)
# Sends to chris@homemine.com
```

---

## Troubleshooting

### "Authentication failed"
- Check password in `.env` is correct
- Make sure `.env` file is uploaded to GoDaddy

### ".env file not found"
- Make sure `.env` is in same folder as `sendmail.php`
- Check file permissions (should be 644)

### Still not working?
- Check `email_errors.log` in public_html
- Verify email is active in GoDaddy

---

## Benefits of .env Configuration:

✅ **Easy to update** - Just edit one file
✅ **Secure** - Password not in code
✅ **Flexible** - Change settings without code changes
✅ **Professional** - Industry standard

---

Your email configuration is now in `.env` file!
Just add the password and deploy! 🚀
