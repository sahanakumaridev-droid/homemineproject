# 📧 Email Testing - Complete Setup

## ✅ What's Been Created

### 1. Testing Scripts
- **`scripts/test-email-production.js`** - Comprehensive CLI testing tool
- **`app/api/test-email/route.ts`** - API endpoint for testing
- **`public/test-email.html`** - Browser-based testing interface

### 2. Documentation
- **`EMAIL_PRODUCTION_SETUP.md`** - Complete setup guide
- **`QUICK_EMAIL_TEST.md`** - Quick reference
- **`.env.local.example`** - Updated with all email configs

### 3. NPM Scripts
```bash
npm run test:email          # Test all providers
npm run test:email:gmail    # Test Gmail only
npm run test:email:brevo    # Test Brevo only
npm run test:email:resend   # Test Resend only
```

---

## 🚀 How to Test (Pick One)

### Method 1: NPM Scripts (Easiest)
```bash
npm run test:email:gmail
```

### Method 2: Direct Script
```bash
node scripts/test-email-production.js --provider=gmail
```

### Method 3: Browser Interface
1. Start dev server: `npm run dev`
2. Visit: http://localhost:3000/test-email.html
3. Select provider and enter email
4. Click "Send Test Email"

### Method 4: API Endpoint
```bash
# Local
curl "http://localhost:3000/api/test-email?provider=gmail&to=test@example.com"

# Production
curl "https://yourdomain.com/api/test-email?provider=gmail&to=test@example.com"
```

---

## 📋 Setup Checklist

### For Gmail:
1. [ ] Enable 2FA: https://myaccount.google.com/security
2. [ ] Generate App Password: https://myaccount.google.com/apppasswords
3. [ ] Add to `.env.local`:
   ```env
   GMAIL_USER=youremail@gmail.com
   GMAIL_APP_PASSWORD=your_16_char_password
   ```
4. [ ] Run: `npm run test:email:gmail`

### For Brevo:
1. [ ] Sign up: https://app.brevo.com/account/register
2. [ ] Get SMTP key: https://app.brevo.com/settings/keys/smtp
3. [ ] Add to `.env.local`:
   ```env
   BREVO_USER=your@email.com
   BREVO_SMTP_KEY=your_smtp_key
   ```
4. [ ] Run: `npm run test:email:brevo`

### For Resend:
1. [ ] Sign up: https://resend.com/signup
2. [ ] Get API key: https://resend.com/api-keys
3. [ ] Install: `npm install resend`
4. [ ] Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_your_key
   ```
5. [ ] Run: `npm run test:email:resend`

---

## 🎯 Production Deployment

### Vercel
```bash
# Add environment variables
vercel env add GMAIL_USER
vercel env add GMAIL_APP_PASSWORD

# Deploy
vercel --prod

# Test
curl "https://your-app.vercel.app/api/test-email?provider=gmail&to=test@example.com"
```

### Other Platforms
1. Upload `.env.local` to server
2. Set file permissions: `chmod 600 .env.local`
3. Test: `node scripts/test-email-production.js`

---

## 🔍 Troubleshooting

### "Missing environment variables"
→ Check `.env.local` file exists and has correct variables

### "Authentication failed"
→ Gmail: Use App Password (not regular password)
→ Brevo: Use SMTP key (not API key)

### "Connection timeout"
→ Test port: `nc -vz smtp.gmail.com 587`
→ Check firewall settings

### "Email not received"
→ Check spam folder
→ Verify recipient email is correct
→ Check provider dashboard for delivery status

---

## 📊 Provider Comparison

| Feature | Gmail | Brevo | Resend |
|---------|-------|-------|--------|
| Free Tier | ~500/day | 300/day | 100/day |
| Setup Time | 2 min | 5 min | 3 min |
| Reliability | High | High | Very High |
| Best For | Testing | Medium traffic | Production |
| API | No | Yes | Yes |

---

## 🎉 Next Steps

Once testing is successful:

1. **Update API Routes** - Use your chosen provider in production
2. **Set Up Monitoring** - Track email delivery rates
3. **Configure Templates** - Create email templates
4. **Add Error Handling** - Implement retry logic
5. **Set Up Alerts** - Get notified of failures

---

## 📞 Support

- **Gmail Issues**: https://support.google.com/mail
- **Brevo Issues**: https://help.brevo.com
- **Resend Issues**: https://resend.com/docs

---

## 🔐 Security Notes

- ✅ `.env.local` is in `.gitignore` (never commit it)
- ✅ Use App Passwords, not main passwords
- ✅ Rotate credentials regularly
- ✅ Monitor for unusual activity
- ✅ Use send-only accounts when possible

---

## ✨ All Testing Methods at a Glance

```bash
# CLI - Test all
npm run test:email

# CLI - Test specific
npm run test:email:gmail

# Browser
http://localhost:3000/test-email.html

# API - GET
curl "http://localhost:3000/api/test-email?provider=gmail&to=test@example.com"

# API - POST
curl -X POST http://localhost:3000/api/test-email \
  -H "Content-Type: application/json" \
  -d '{"provider":"gmail","to":"test@example.com"}'
```

---

**You're all set! Pick your preferred testing method and verify your email setup. 🚀**
