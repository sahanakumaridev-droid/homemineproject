# Vercel Deployment Guide for HomeMine

## ✅ Pre-Deployment Checklist

Your code is ready to deploy! Here's what's been configured:

- ✅ Email system with homemineinfo@gmail.com
- ✅ Footer with eXp Realty logo
- ✅ Privacy Policy and Terms of Service updated
- ✅ Contact forms working
- ✅ Production build successful

## 🚀 Deployment Steps

### Step 1: Push to GitHub

```bash
git push origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Click "Deploy"

### Step 3: **CRITICAL** - Add Environment Variables

⚠️ **The email system will NOT work without these!**

Go to Vercel Dashboard → Your Project → Settings → Environment Variables

Add these variables:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=homemineinfo@gmail.com
SMTP_PASS=csvufxrowmsikyyt
EMAIL_TO=chris@homemine.com
EMAIL_FROM=homemineinfo@gmail.com
EMAIL_FROM_NAME=HomeMine Real Estate
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyA4VqypYYccS7r615CQGD45VMtL4s94VKQ
```

### Step 4: Redeploy

After adding environment variables:
1. Go to Deployments tab
2. Click the three dots on the latest deployment
3. Click "Redeploy"

## 🧪 Testing After Deployment

1. Visit your live site
2. Fill out a contact form
3. Check chris@homemine.com for the email notification

## ⚠️ Important Notes

### Email Configuration
- **Sender:** homemineinfo@gmail.com
- **Receiver:** chris@homemine.com
- **Display:** info@homemine.com (but links to chris@homemine.com)

### Security
- Never commit `.env.local` to GitHub (it's in .gitignore)
- Environment variables are stored securely in Vercel
- SMTP password is an App Password, not your Gmail password

### If Emails Don't Work After Deployment

1. **Check Vercel Logs:**
   - Go to Vercel Dashboard → Your Project → Deployments
   - Click on the latest deployment
   - Check "Functions" tab for errors

2. **Verify Environment Variables:**
   - Make sure all variables are added
   - No extra spaces in values
   - Redeploy after adding variables

3. **Test Gmail SMTP:**
   - Make sure homemineinfo@gmail.com App Password is still valid
   - Check if 2-Step Verification is enabled on the Gmail account

## 📧 Email Flow

```
User fills form → 
Next.js API → 
Gmail SMTP (homemineinfo@gmail.com) → 
chris@homemine.com inbox
```

## 🔄 Future Updates

To update the site:
1. Make changes locally
2. Test with `npm run dev`
3. Commit: `git add -A && git commit -m "Your message"`
4. Push: `git push origin main`
5. Vercel auto-deploys!

## 📞 Support

If you need help:
- Check Vercel deployment logs
- Verify environment variables are set
- Test email locally first with `node scripts/test-email.js`

---

**Your site is ready to deploy! 🎉**
