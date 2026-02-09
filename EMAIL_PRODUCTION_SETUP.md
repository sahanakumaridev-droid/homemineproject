# 📧 Production Email Setup Guide

Complete guide for testing and deploying email functionality in production.

## 🎯 Quick Start

### 1. Choose Your Email Provider

| Provider | Free Tier | Best For | Setup Time |
|----------|-----------|----------|------------|
| **Gmail** | Unlimited* | Testing, small projects | 2 min |
| **Brevo** | 300/day | Medium traffic | 5 min |
| **Resend** | 100/day, 3000/month | Production apps | 3 min |
| **Custom SMTP** | Varies | Existing infrastructure | Varies |

*Gmail has daily sending limits (~500/day for personal accounts)

---

## 🚀 Setup Instructions

### Option 1: Gmail (Recommended for Testing)

1. **Enable 2-Factor Authentication**
   - Go to: https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password**
   - Visit: https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Copy the 16-character password

3. **Add to `.env.local`**
   ```env
   GMAIL_USER=youremail@gmail.com
   GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
   ```

### Option 2: Brevo (Sendinblue)

1. **Create Free Account**
   - Sign up: https://app.brevo.com/account/register

2. **Get SMTP Credentials**
   - Go to: https://app.brevo.com/settings/keys/smtp
   - Copy your login email and SMTP key

3. **Add to `.env.local`**
   ```env
   BREVO_USER=your-email@example.com
   BREVO_SMTP_KEY=your_smtp_key_here
   ```

### Option 3: Resend (Recommended for Production)

1. **Create Account**
   - Sign up: https://resend.com/signup

2. **Get API Key**
   - Go to: https://resend.com/api-keys
   - Create new API key

3. **Install Package**
   ```bash
   npm install resend
   ```

4. **Add to `.env.local`**
   ```env
   RESEND_API_KEY=re_your_api_key_here
   ```

### Option 4: Custom SMTP

```env
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your_password
```

---

## 🧪 Testing

### Method 1: Command Line Script (Recommended)

Test all providers at once:
```bash
node scripts/test-email-production.js
```

Test specific provider:
```bash
node scripts/test-email-production.js --provider=gmail
node scripts/test-email-production.js --provider=brevo
node scripts/test-email-production.js --provider=resend
```

### Method 2: API Endpoint

**Via Browser:**
```
https://yourdomain.com/api/test-email?provider=gmail&to=test@example.com
```

**Via cURL:**
```bash
curl -X POST https://yourdomain.com/api/test-email \
  -H "Content-Type: application/json" \
  -d '{"provider":"gmail","to":"test@example.com"}'
```

**Via JavaScript:**
```javascript
fetch('/api/test-email', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    provider: 'gmail',
    to: 'test@example.com'
  })
})
.then(r => r.json())
.then(console.log);
```

### Method 3: Local Testing

```bash
# Set test recipient
echo "TEST_EMAIL=your-email@example.com" >> .env.local

# Run test
node scripts/test-email-production.js
```

---

## 🔧 Troubleshooting

### Gmail Issues

**Error: "Invalid login"**
- ✅ Ensure 2FA is enabled
- ✅ Use App Password, not regular password
- ✅ Remove spaces from app password

**Error: "Connection timeout"**
- ✅ Check firewall allows port 587
- ✅ Try port 465 with `secure: true`

### Brevo Issues

**Error: "Authentication failed"**
- ✅ Use SMTP key, not API key
- ✅ Verify email is confirmed in Brevo dashboard

### General SMTP Issues

**Test connection:**
```bash
# Test port 587
nc -vz smtp.gmail.com 587

# Test port 465
nc -vz smtp.gmail.com 465

# Or use telnet
telnet smtp.gmail.com 587
```

**Check DNS:**
```bash
nslookup smtp.gmail.com
```

---

## 🌐 Production Deployment

### Vercel Deployment

1. **Add Environment Variables**
   ```bash
   vercel env add GMAIL_USER
   vercel env add GMAIL_APP_PASSWORD
   # Or your chosen provider's variables
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Test Production**
   ```bash
   curl https://your-app.vercel.app/api/test-email?provider=gmail&to=test@example.com
   ```

### GoDaddy/cPanel Deployment

1. **Upload `.env.local` to server**
   - Use FTP/SFTP or cPanel File Manager
   - Place in project root (same level as `package.json`)

2. **Set file permissions**
   ```bash
   chmod 600 .env.local
   ```

3. **Test from server**
   ```bash
   cd /path/to/your/app
   node scripts/test-email-production.js
   ```

### Environment Variables Checklist

Before deploying, ensure these are set:

**For Gmail:**
- [ ] `GMAIL_USER`
- [ ] `GMAIL_APP_PASSWORD`

**For Brevo:**
- [ ] `BREVO_USER`
- [ ] `BREVO_SMTP_KEY`

**For Resend:**
- [ ] `RESEND_API_KEY`

**For Custom SMTP:**
- [ ] `SMTP_HOST`
- [ ] `SMTP_PORT`
- [ ] `SMTP_USER`
- [ ] `SMTP_PASS`

**Optional:**
- [ ] `TEST_EMAIL` (for testing)

---

## 📊 Monitoring

### Check Email Delivery

1. **Check spam folder** - First place to look
2. **Check provider dashboard** - Most providers show delivery stats
3. **Enable logging** - Check server logs for errors

### Production Monitoring

Add to your API routes:
```typescript
console.log('Email sent:', {
  to: recipient,
  messageId: info.messageId,
  timestamp: new Date().toISOString()
});
```

---

## 🔒 Security Best Practices

1. **Never commit `.env.local`** - Already in `.gitignore`
2. **Use App Passwords** - Not your main account password
3. **Rotate credentials** - Change passwords periodically
4. **Limit permissions** - Use send-only accounts
5. **Monitor usage** - Watch for unusual activity

---

## 📈 Scaling Recommendations

| Daily Emails | Recommended Provider |
|--------------|---------------------|
| < 100 | Gmail |
| 100 - 300 | Brevo Free |
| 300 - 3,000 | Resend Free |
| 3,000+ | Brevo/Resend Paid |

---

## 🆘 Support

### Provider Support Links

- **Gmail**: https://support.google.com/mail
- **Brevo**: https://help.brevo.com
- **Resend**: https://resend.com/docs

### Common Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| `EAUTH` | Authentication failed | Check credentials |
| `ETIMEDOUT` | Connection timeout | Check firewall/ports |
| `ECONNREFUSED` | Connection refused | Wrong host/port |
| `ESOCKET` | Socket error | Network issue |

---

## ✅ Production Checklist

Before going live:

- [ ] Email provider configured
- [ ] Environment variables set
- [ ] Test email sent successfully
- [ ] Spam folder checked
- [ ] Production endpoint tested
- [ ] Error logging enabled
- [ ] Backup provider configured (optional)
- [ ] Rate limiting considered
- [ ] Monitoring setup

---

## 🎉 Success!

Once you see "✅ Email sent successfully" in your tests, you're ready for production!

**Next Steps:**
1. Test with real form submissions
2. Monitor delivery rates
3. Set up email templates
4. Configure error notifications
