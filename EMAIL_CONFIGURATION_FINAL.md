# ✅ Email Configuration - Localhost vs Production

## Summary

**Localhost (Testing)**: Next.js API → Gmail SMTP → `sana@zeorbit.com`
**Production (GoDaddy)**: PHP → Microsoft 365 SMTP → `chris@homemine.com`

---

## Localhost Configuration (Already Set Up)

### Current Setup:
- **API Routes**: `/api/submit-lead` and `/api/submit-buyer-lead`
- **Sends From**: `sahanakumaridev@gmail.com` (via Gmail SMTP)
- **Sends To**: `sana@zeorbit.com`
- **Configuration**: `.env.local`

### Testing Locally:
```bash
npm run dev
# Visit http://localhost:3000
# Fill form → Email goes to sana@zeorbit.com
```

✅ **Already working!**

---

## Production Configuration (GoDaddy)

### Setup Required:

1. **Get password for `lead@homemine.com`**
   - Login to GoDaddy
   - Go to: Email & Office → Microsoft 365
   - Reset password if needed

2. **Update `public/sendmail.php`** (Line 38):
   ```php
   $smtp_pass = 'YOUR_EMAIL_PASSWORD'; // Replace with actual password
   ```

3. **Email Flow**:
   - **Sends From**: `lead@homemine.com` (Microsoft 365)
   - **Sends To**: `chris@homemine.com`
   - **Reply-To**: Customer's email

### Deploy to GoDaddy:
```bash
npm run build
cp public/sendmail.php out/sendmail.php
cp public/PHPMailer.php out/PHPMailer.php
```

Upload `out/` folder to GoDaddy's `public_html/`

---

## How It Works

### Localhost (Development):
```
Form Submit
    ↓
JavaScript detects localhost
    ↓
Sends to /api/submit-lead
    ↓
Next.js API uses Gmail SMTP
    ↓
Email arrives at sana@zeorbit.com
```

### Production (GoDaddy):
```
Form Submit
    ↓
JavaScript detects production domain
    ↓
Sends to /sendmail.php
    ↓
PHP uses Microsoft 365 SMTP
    ↓
Sends from lead@homemine.com
    ↓
Email arrives at chris@homemine.com
```

---

## Files Configuration

### Localhost (.env.local):
```env
GMAIL_USER=sahanakumaridev@gmail.com
GMAIL_APP_PASSWORD=sgzgyddkohbetpdd
EMAIL_TO=sana@zeorbit.com
```

### Production (sendmail.php):
```php
$smtp_host = 'smtp.office365.com';
$smtp_port = 587;
$smtp_user = 'lead@homemine.com';
$smtp_pass = 'YOUR_EMAIL_PASSWORD'; // ← Add this
$to_email = 'chris@homemine.com';
$from_email = 'lead@homemine.com';
```

---

## Testing

### Test Localhost:
```bash
npm run dev
# Visit http://localhost:3000
# Submit form
# Check sana@zeorbit.com inbox
```

### Test Production:
```bash
# After deploying to GoDaddy
# Visit https://homemine.com
# Submit form
# Check chris@homemine.com inbox
```

---

## What You Need to Do

### For Localhost (Already Done):
✅ Nothing - already configured!

### For Production:
1. ⚠️ Get password for `lead@homemine.com`
2. ⚠️ Update line 38 in `public/sendmail.php`
3. ⚠️ Deploy to GoDaddy

---

## Email Addresses Summary

| Environment | Sends From | Sends To | Method |
|------------|------------|----------|---------|
| **Localhost** | sahanakumaridev@gmail.com | sana@zeorbit.com | Gmail SMTP |
| **Production** | lead@homemine.com | chris@homemine.com | Microsoft 365 |

---

## Current Status

✅ **Localhost**: Working (uses Gmail)
⚠️ **Production**: Needs password for lead@homemine.com

Once you add the password, production will work 100%!
