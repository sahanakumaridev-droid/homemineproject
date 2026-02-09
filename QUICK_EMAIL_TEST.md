# ⚡ Quick Email Test Guide

## 🎯 Test in 3 Steps

### 1. Configure (Choose ONE)

**Gmail** (Fastest):
```env
GMAIL_USER=youremail@gmail.com
GMAIL_APP_PASSWORD=your_16_char_password
```
Get app password: https://myaccount.google.com/apppasswords

**Brevo** (300/day free):
```env
BREVO_USER=your@email.com
BREVO_SMTP_KEY=your_smtp_key
```
Get key: https://app.brevo.com/settings/keys/smtp

**Resend** (Best for production):
```env
RESEND_API_KEY=re_your_key
```
Get key: https://resend.com/api-keys

### 2. Test Locally

```bash
# Test all providers
node scripts/test-email-production.js

# Test specific provider
node scripts/test-email-production.js --provider=gmail
```

### 3. Test Production

**Browser:**
```
https://yourdomain.com/api/test-email?provider=gmail&to=test@example.com
```

**Command line:**
```bash
curl "https://yourdomain.com/api/test-email?provider=gmail&to=test@example.com"
```

---

## 🔥 One-Liner Tests

```bash
# Gmail
node scripts/test-email-production.js --provider=gmail

# Brevo
node scripts/test-email-production.js --provider=brevo

# Resend
node scripts/test-email-production.js --provider=resend

# All at once
node scripts/test-email-production.js
```

---

## ✅ Success Looks Like

```
✅ Environment variables found
📧 SMTP Host: smtp.gmail.com:587
🔄 Verifying SMTP connection...
✅ SMTP connection verified
📤 Sending test email...
✅ Email sent successfully!
📬 Message ID: <abc123@gmail.com>
```

---

## ❌ Common Fixes

**"Missing environment variables"**
→ Add to `.env.local` file

**"Authentication failed"**
→ Gmail: Use App Password, not regular password
→ Brevo: Use SMTP key, not API key

**"Connection timeout"**
→ Check firewall allows port 587
→ Try: `nc -vz smtp.gmail.com 587`

---

## 🚀 Deploy to Production

**Vercel:**
```bash
vercel env add GMAIL_USER
vercel env add GMAIL_APP_PASSWORD
vercel --prod
```

**Test production:**
```bash
curl "https://your-app.vercel.app/api/test-email?provider=gmail&to=test@example.com"
```

---

## 📞 Need Help?

See full guide: `EMAIL_PRODUCTION_SETUP.md`
