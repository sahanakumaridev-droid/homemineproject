# ✅ ONE .env.local File for Everything!

## Simple Setup - All Configuration in ONE File

---

## Configuration File: `.env.local`

### Localhost Testing:
```env
GMAIL_USER=sahanakumaridev@gmail.com
GMAIL_APP_PASSWORD=sgzgyddkohbetpdd
EMAIL_TO=sana@zeorbit.com
```

### Production (GoDaddy):
```env
SMTP_USER=lead@homemine.com
SMTP_PASS=YOUR_EMAIL_PASSWORD_HERE  ← Add password here
EMAIL_TO_PROD=chris@homemine.com
```

---

## Setup Steps:

### 1. Add Production Password

Open `.env.local` and update line 16:
```env
SMTP_PASS=YOUR_EMAIL_PASSWORD_HERE
```

Replace with your `lead@homemine.com` password:
```env
SMTP_PASS=your-actual-password
```

### 2. Deploy to GoDaddy

```bash
npm run build
cp public/sendmail.php out/sendmail.php
cp public/PHPMailer.php out/PHPMailer.php
cp .env.local out/.env.local
```

Upload to GoDaddy's `public_html/`:
- sendmail.php
- PHPMailer.php
- .env.local

---

## How It Works:

### Localhost:
- Uses Next.js API routes
- Reads: `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `EMAIL_TO`
- Sends to: `sana@zeorbit.com`

### Production:
- Uses sendmail.php
- Reads: `SMTP_USER`, `SMTP_PASS`, `EMAIL_TO_PROD`
- Sends from: `lead@homemine.com`
- Sends to: `chris@homemine.com`

---

## Testing:

### Test Localhost:
```bash
npm run dev
# Submit form → Email goes to sana@zeorbit.com
```

### Test Production:
```bash
# After deploying to GoDaddy
# Visit https://homemine.com
# Submit form → Email goes to chris@homemine.com
```

---

## Change Recipients:

Want to change who receives emails? Just edit `.env.local`:

```env
# For localhost testing
EMAIL_TO=different@email.com

# For production
EMAIL_TO_PROD=different@email.com
```

---

ONE file, all configuration! 🎯
