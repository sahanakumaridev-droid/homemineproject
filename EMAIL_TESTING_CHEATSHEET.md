# 📧 Email Testing Cheat Sheet

## 🎯 All Testing Methods

```
┌─────────────────────────────────────────────────────────────┐
│                    EMAIL TESTING OPTIONS                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1️⃣  NPM SCRIPTS (Recommended)                              │
│     npm run test:email                  # Test all          │
│     npm run test:email:gmail            # Gmail only        │
│     npm run test:email:brevo            # Brevo only        │
│     npm run test:email:resend           # Resend only       │
│                                                              │
│  2️⃣  DIRECT SCRIPT                                           │
│     node scripts/test-email-production.js                   │
│     node scripts/test-email-production.js --provider=gmail  │
│                                                              │
│  3️⃣  BROWSER INTERFACE                                       │
│     http://localhost:3000/test-email.html                   │
│                                                              │
│  4️⃣  API ENDPOINT                                            │
│     GET  /api/test-email?provider=gmail&to=test@email.com  │
│     POST /api/test-email                                    │
│          Body: {"provider":"gmail","to":"test@email.com"}   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## ⚙️ Environment Variables

```env
# GMAIL
GMAIL_USER=youremail@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop

# BREVO
BREVO_USER=your@email.com
BREVO_SMTP_KEY=your_smtp_key

# RESEND
RESEND_API_KEY=re_your_api_key

# CUSTOM SMTP
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your_password

# OPTIONAL
TEST_EMAIL=test@example.com
```

## 🔧 Quick Setup Commands

```bash
# Gmail Setup
echo 'GMAIL_USER=your@gmail.com' >> .env.local
echo 'GMAIL_APP_PASSWORD=your_app_password' >> .env.local
npm run test:email:gmail

# Brevo Setup
echo 'BREVO_USER=your@email.com' >> .env.local
echo 'BREVO_SMTP_KEY=your_smtp_key' >> .env.local
npm run test:email:brevo

# Resend Setup
npm install resend
echo 'RESEND_API_KEY=re_your_key' >> .env.local
npm run test:email:resend
```

## 🌐 Production Testing

```bash
# Vercel
vercel env add GMAIL_USER
vercel env add GMAIL_APP_PASSWORD
vercel --prod

# Test Production
curl "https://your-app.vercel.app/api/test-email?provider=gmail&to=test@example.com"

# Or via browser
https://your-app.vercel.app/test-email.html
```

## 🔍 Debugging Commands

```bash
# Check environment variables
cat .env.local

# Test SMTP connection
nc -vz smtp.gmail.com 587
telnet smtp.gmail.com 587

# Check DNS
nslookup smtp.gmail.com

# View logs
npm run test:email:gmail 2>&1 | tee email-test.log
```

## ✅ Success Indicators

```
✅ Environment variables found
✅ SMTP connection verified
✅ Email sent successfully!
📬 Message ID: <abc123@gmail.com>
📨 Sent to: test@example.com
```

## ❌ Common Errors & Fixes

| Error | Fix |
|-------|-----|
| Missing env vars | Add to `.env.local` |
| Auth failed (Gmail) | Use App Password |
| Auth failed (Brevo) | Use SMTP key (not API key) |
| Connection timeout | Check firewall, test port |
| Email not received | Check spam folder |

## 📊 Provider Quick Reference

| Provider | Free Limit | Port | Setup Link |
|----------|-----------|------|------------|
| Gmail | ~500/day | 587 | https://myaccount.google.com/apppasswords |
| Brevo | 300/day | 587 | https://app.brevo.com/settings/keys/smtp |
| Resend | 100/day | API | https://resend.com/api-keys |

## 🚀 Quick Start (30 seconds)

```bash
# 1. Add credentials
echo 'GMAIL_USER=your@gmail.com' >> .env.local
echo 'GMAIL_APP_PASSWORD=your_password' >> .env.local

# 2. Test
npm run test:email:gmail

# 3. Done! ✅
```

## 📁 Files Created

```
scripts/test-email-production.js    # CLI testing tool
app/api/test-email/route.ts         # API endpoint
public/test-email.html              # Browser interface
EMAIL_PRODUCTION_SETUP.md           # Full guide
QUICK_EMAIL_TEST.md                 # Quick reference
EMAIL_TEST_SUMMARY.md               # Summary
TEST_EMAIL_NOW.md                   # Instant start
```

## 🎯 Recommended Flow

```
1. Choose provider (Gmail for testing, Resend for production)
2. Add credentials to .env.local
3. Run: npm run test:email:gmail
4. Check inbox
5. Deploy to production
6. Test production endpoint
7. Monitor delivery
```

## 💡 Pro Tips

- Use Gmail for local testing
- Use Resend for production
- Always check spam folder first
- Set TEST_EMAIL env var for convenience
- Monitor provider dashboards
- Keep credentials in password manager
- Rotate passwords regularly

## 🆘 Get Help

```bash
# View full documentation
cat EMAIL_PRODUCTION_SETUP.md

# Quick reference
cat QUICK_EMAIL_TEST.md

# Instant start
cat TEST_EMAIL_NOW.md
```

---

**Pick a method, test, and ship! 🚀**
