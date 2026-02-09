# 🚀 Test Your Email RIGHT NOW

## Step 1: Choose Provider (2 minutes)

### Option A: Gmail (Fastest)
```bash
# 1. Get App Password: https://myaccount.google.com/apppasswords
# 2. Add to .env.local:
echo 'GMAIL_USER=youremail@gmail.com' >> .env.local
echo 'GMAIL_APP_PASSWORD=your_16_char_password' >> .env.local
```

### Option B: Brevo (300 emails/day free)
```bash
# 1. Sign up: https://app.brevo.com/account/register
# 2. Get SMTP key: https://app.brevo.com/settings/keys/smtp
# 3. Add to .env.local:
echo 'BREVO_USER=your@email.com' >> .env.local
echo 'BREVO_SMTP_KEY=your_smtp_key' >> .env.local
```

---

## Step 2: Test (30 seconds)

### Quick Test
```bash
npm run test:email:gmail
```

### Or Test All Providers
```bash
npm run test:email
```

### Or Use Browser
```bash
npm run dev
# Then visit: http://localhost:3000/test-email.html
```

---

## Step 3: Verify

✅ Look for: "Email sent successfully!"
📬 Check your inbox (and spam folder)
🎉 Done!

---

## 🔥 One-Command Test

```bash
# Gmail
npm run test:email:gmail

# Brevo  
npm run test:email:brevo

# Resend
npm run test:email:resend
```

---

## 🌐 Test Production

```bash
# After deploying to Vercel/production
curl "https://yourdomain.com/api/test-email?provider=gmail&to=test@example.com"
```

---

## ❌ If It Fails

**"Missing environment variables"**
```bash
# Check your .env.local file
cat .env.local
```

**"Authentication failed"**
- Gmail: Make sure you're using App Password (not regular password)
- Brevo: Make sure you're using SMTP key (not API key)

**"Connection timeout"**
```bash
# Test if port is open
nc -vz smtp.gmail.com 587
```

---

## 📚 Need More Help?

- **Quick Guide**: `QUICK_EMAIL_TEST.md`
- **Full Guide**: `EMAIL_PRODUCTION_SETUP.md`
- **Summary**: `EMAIL_TEST_SUMMARY.md`

---

## 🎯 TL;DR

```bash
# 1. Add credentials to .env.local
echo 'GMAIL_USER=your@gmail.com' >> .env.local
echo 'GMAIL_APP_PASSWORD=abcdefghijklmnop' >> .env.local

# 2. Test
npm run test:email:gmail

# 3. Check inbox
# Done! 🎉
```
